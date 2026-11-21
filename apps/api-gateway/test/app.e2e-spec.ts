import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { ApiGatewayModule } from './../src/api-gateway.module';
import { configureApp } from './../src/app.setup';

interface GatewayEnvelope<T> {
  success: boolean;
  statusCode: number;
  data: T;
  timestamp: string;
}

interface ErrorEnvelope {
  success: boolean;
  statusCode: number;
  error: string;
  message: string | string[];
  timestamp: string;
  path: string;
}

describe('ApiGatewayController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [ApiGatewayModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    configureApp(app, { enableSwagger: true });
    await app.init();
  });

  it('/api/v1 (GET) should return wrapped gateway status', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/v1')
      .expect(200);

    const body = response.body as GatewayEnvelope<{
      service: string;
      status: string;
      version: string;
    }>;

    expect(body.success).toBe(true);
    expect(body.statusCode).toBe(200);
    expect(body.data).toEqual({
      service: 'api-gateway',
      status: 'running',
      version: 'v1',
    });
  });

  it('/api/v1/health/live (GET) should return liveness status', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/v1/health/live')
      .expect(200);

    const body = response.body as GatewayEnvelope<{
      status: string;
      service: string;
    }>;

    expect(body.success).toBe(true);
    expect(body.data.status).toBe('ok');
    expect(body.data.service).toBe('api-gateway');
  });

  it('/api/v1/health/ready (GET) should return readiness status', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/v1/health/ready')
      .expect(200);

    const body = response.body as GatewayEnvelope<{
      status: string;
    }>;

    expect(body.success).toBe(true);
    expect(body.data.status).toBe('ok');
  });

  it('/api/v1/docs-json (GET) should expose OpenAPI spec', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/v1/docs-json')
      .expect(200);

    const body = response.body as { openapi: string; info: { title: string } };

    expect(body.openapi).toBeDefined();
    expect(body.info.title).toContain('API Gateway');
  });

  it('unknown route should return standardized error envelope', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/v1/non-existent')
      .expect(404);

    const body = response.body as ErrorEnvelope;

    expect(body.success).toBe(false);
    expect(body.statusCode).toBe(404);
    expect(body.path).toBe('/api/v1/non-existent');
  });

  afterEach(async () => {
    await app.close();
  });
});
