import { Test, TestingModule } from '@nestjs/testing';
import {
  HealthCheckResult,
  HealthCheckService,
  MemoryHealthIndicator,
} from '@nestjs/terminus';
import { HealthController } from './health.controller';

describe('HealthController', () => {
  let controller: HealthController;
  let healthCheckService: { check: jest.Mock };
  let memoryIndicator: { checkHeap: jest.Mock };

  beforeEach(async () => {
    healthCheckService = {
      check: jest.fn(),
    };
    memoryIndicator = {
      checkHeap: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [
        { provide: HealthCheckService, useValue: healthCheckService },
        { provide: MemoryHealthIndicator, useValue: memoryIndicator },
      ],
    }).compile();

    controller = module.get<HealthController>(HealthController);
  });

  it('should return liveness probe', () => {
    const result = controller.getLiveness();

    expect(result.status).toBe('ok');
    expect(result.service).toBe('api-gateway');
    expect(typeof result.uptimeSeconds).toBe('number');
    expect(typeof result.timestamp).toBe('string');
  });

  it('should return readiness probe via Terminus', async () => {
    const mockResult: HealthCheckResult = {
      status: 'ok',
      info: { memory_heap: { status: 'up' } },
      error: {},
      details: { memory_heap: { status: 'up' } },
    };
    healthCheckService.check.mockResolvedValue(mockResult);

    const result = await controller.getReadiness();

    expect(healthCheckService.check).toHaveBeenCalledTimes(1);
    expect(result).toEqual(mockResult);
  });
});
