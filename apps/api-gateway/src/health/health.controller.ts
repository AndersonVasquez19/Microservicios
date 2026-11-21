import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import {
  HealthCheck,
  HealthCheckResult,
  HealthCheckService,
  MemoryHealthIndicator,
} from '@nestjs/terminus';

export interface LivenessResponse {
  status: 'ok';
  service: string;
  uptimeSeconds: number;
  timestamp: string;
}

@ApiTags('Health')
@Controller('health')
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly memory: MemoryHealthIndicator,
  ) {}

  @Get('live')
  @ApiOperation({ summary: 'Liveness probe del API Gateway' })
  @ApiResponse({ status: 200, description: 'Servicio activo' })
  getLiveness(): LivenessResponse {
    return {
      status: 'ok',
      service: 'api-gateway',
      uptimeSeconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
    };
  }

  @Get('ready')
  @HealthCheck()
  @ApiOperation({ summary: 'Readiness probe del API Gateway' })
  @ApiResponse({
    status: 200,
    description: 'Servicio listo para recibir tráfico',
  })
  @ApiResponse({ status: 503, description: 'Servicio no disponible' })
  getReadiness(): Promise<HealthCheckResult> {
    return this.health.check([
      () => this.memory.checkHeap('memory_heap', 300 * 1024 * 1024),
    ]);
  }
}
