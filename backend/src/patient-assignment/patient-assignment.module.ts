
import { Module } from '@nestjs/common';

import { PatientAssignmentController } from './patient-assignment.controller.js';
import { PatientAssignmentService } from './patient-assignment.service.js';

import { PrismaModule } from '../prisma/prisma.module.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
  ],
  controllers: [
    PatientAssignmentController,
  ],
  providers: [
    PatientAssignmentService,
  ],
  exports: [
    PatientAssignmentService,
  ],
})
export class PatientAssignmentModule {}
