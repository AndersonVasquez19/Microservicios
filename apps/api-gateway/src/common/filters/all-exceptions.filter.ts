import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

interface ErrorResponseBody {
  success: false;
  statusCode: number;
  error: string;
  message: string | string[];
  timestamp: string;
  path: string;
}

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const isHttpException = exception instanceof HttpException;
    const statusCode = isHttpException
      ? exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;

    const { error, message } = this.extractErrorDetails(exception, statusCode);

    const requestPath = request.originalUrl || request.url;

    if (statusCode >= Number(HttpStatus.INTERNAL_SERVER_ERROR)) {
      const stack = exception instanceof Error ? exception.stack : undefined;
      this.logger.error(
        `${request.method} ${requestPath} -> ${statusCode}: ${JSON.stringify(message)}`,
        stack,
      );
    } else {
      this.logger.warn(
        `${request.method} ${requestPath} -> ${statusCode}: ${JSON.stringify(message)}`,
      );
    }

    const body: ErrorResponseBody = {
      success: false,
      statusCode,
      error,
      message,
      timestamp: new Date().toISOString(),
      path: requestPath,
    };

    response.status(statusCode).json(body);
  }

  private extractErrorDetails(
    exception: unknown,
    statusCode: number,
  ): { error: string; message: string | string[] } {
    if (exception instanceof HttpException) {
      const res = exception.getResponse();
      if (typeof res === 'string') {
        return {
          error: HttpStatus[statusCode] ?? 'HttpException',
          message: res,
        };
      }

      if (typeof res === 'object' && res !== null) {
        const resObj = res as Record<string, unknown>;
        const rawMessage = resObj.message;
        const message =
          typeof rawMessage === 'string' || Array.isArray(rawMessage)
            ? (rawMessage as string | string[])
            : exception.message;
        const error =
          typeof resObj.error === 'string'
            ? resObj.error
            : (HttpStatus[statusCode] ?? 'HttpException');

        return { error, message };
      }
    }

    return {
      error: 'Internal Server Error',
      message: 'An unexpected internal server error occurred',
    };
  }
}
