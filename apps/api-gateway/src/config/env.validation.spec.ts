import { Environment, validateEnv } from './env.validation';

describe('validateEnv', () => {
  it('should apply default values when optional variables are omitted', () => {
    const result = validateEnv({});

    expect(result.NODE_ENV).toBe(Environment.Development);
    expect(result.PORT).toBe(3000);
    expect(result.API_PREFIX).toBe('api');
    expect(result.CORS_ORIGINS).toBe('*');
    expect(result.LOG_LEVEL).toBe('info');
  });

  it('should accept valid explicit configuration', () => {
    const result = validateEnv({
      NODE_ENV: 'production',
      PORT: '8080',
      API_PREFIX: 'gateway',
      CORS_ORIGINS: 'https://example.com',
      LOG_LEVEL: 'warn',
    });

    expect(result.NODE_ENV).toBe(Environment.Production);
    expect(result.PORT).toBe(8080);
    expect(result.API_PREFIX).toBe('gateway');
  });

  it('should throw when PORT is out of range', () => {
    expect(() => validateEnv({ PORT: '70000' })).toThrow(
      /Invalid environment variables/,
    );
  });

  it('should throw when NODE_ENV is invalid', () => {
    expect(() => validateEnv({ NODE_ENV: 'staging' })).toThrow(
      /Invalid environment variables/,
    );
  });
});
