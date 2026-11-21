import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ApiGatewayService } from './api-gateway.service';
import type { GatewayStatus } from './api-gateway.service';

@ApiTags('Gateway')
@Controller()
export class ApiGatewayController {
  constructor(private readonly apiGatewayService: ApiGatewayService) {}

  @Get()
  @ApiOperation({ summary: 'Información básica del API Gateway' })
  @ApiResponse({ status: 200, description: 'Estado operativo del Gateway' })
  getInfo(): GatewayStatus {
    return this.apiGatewayService.getInfo();
  }
}
