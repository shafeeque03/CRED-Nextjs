import { Controller, Get } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { asapScheduler } from 'rxjs';

@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get()
  getReport() {
    return this.reportsService.generateReport();
  }
}
