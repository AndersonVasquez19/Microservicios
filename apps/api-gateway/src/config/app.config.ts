import { registerAs } from '@nestjs/config';

export interface AppConfig {
  nodeEnv: string;
  port: number;
  apiPrefix: string;
  corsOrigins: string[] | boolean;
  logLevel: string;
}

function parseCorsOrigins(rawOrigins: string): string[] | boolean {
  const trimmed = rawOrigins.trim();
  if (trimmed === '*') {
    return true;
  }

  return trimmed
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
}

export const appConfig = registerAs('app', (): AppConfig => {
  return {
    nodeEnv: process.env.NODE_ENV ?? 'development',
    port: Number.parseInt(process.env.PORT ?? '3000', 10),
    apiPrefix: process.env.API_PREFIX ?? 'api',
    corsOrigins: parseCorsOrigins(process.env.CORS_ORIGINS ?? '*'),
    logLevel: process.env.LOG_LEVEL ?? 'info',
  };
});
