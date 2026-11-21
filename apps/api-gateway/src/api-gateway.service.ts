import { Injectable } from '@nestjs/common';

export interface GatewayStatus {
  service: string;
  status: string;
  version: string;
}

@Injectable()
export class ApiGatewayService {
  getInfo(): GatewayStatus {
    return {
      service: 'api-gateway',
      status: 'running',
      version: 'v1',
    };
  }
}
