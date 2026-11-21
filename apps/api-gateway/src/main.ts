import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { Logger as PinoLogger } from 'nestjs-pino';
import { ApiGatewayModule } from './api-gateway.module';
import { configureApp } from './app.setup';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(ApiGatewayModule, {
    bufferLogs: true,
  });

  app.useLogger(app.get(PinoLogger));
  app.enableShutdownHooks();

  const config = configureApp(app, {
    enableSwagger: process.env.NODE_ENV !== 'production',
  });

  await app.listen(config.port);

  const logger = new Logger('Bootstrap');
  logger.log(
    `API Gateway running on http://localhost:${config.port}/${config.apiPrefix}/v1`,
  );
  if (config.nodeEnv !== 'production') {
    logger.log(
      `Swagger docs available at http://localhost:${config.port}/${config.apiPrefix}/v1/docs`,
    );
  }
}

void bootstrap();
