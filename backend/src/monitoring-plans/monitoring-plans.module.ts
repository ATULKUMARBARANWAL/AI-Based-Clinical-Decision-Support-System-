import { Module } from '@nestjs/common';

import { MonitoringPlansController } from './monitoring-plans.controller.js';
import { MonitoringPlansService } from './monitoring-plans.service.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [MonitoringPlansController],
  providers: [MonitoringPlansService],
})
export class MonitoringPlansModule {}