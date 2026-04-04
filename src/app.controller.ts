import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getStatus() {
    return {
      status: 'success',
      message: 'NestJS User Management API is running',
      version: '1.0.0',
    };
  }
}
