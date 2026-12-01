
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';

import { ObservationsService } from './observations.service.js';

@Controller('observations')
export class ObservationsController {
  constructor(
    private readonly observationsService: ObservationsService,
  ) {}

  // POST /observations
  @Post()
  create(
    @Body()
    body: {
      patientId: string;
      heartRate?: number;
      systolicBP?: number;
      diastolicBP?: number;
      spo2?: number;
      temperature?: number;
      glucose?: number;
      source?: string;
      recordedAt?: string;
    },
  ) {
    return this.observationsService.create(body);
  }

  // GET /observations
  @Get()
  findAll() {
    return this.observationsService.findAll();
  }

  // GET /observations/patient/:patientId
  @Get('patient/:patientId')
  findByPatient(@Param('patientId') patientId: string) {
    return this.observationsService.findByPatient(patientId);
  }

  // GET /observations/:id
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.observationsService.findOne(id);
  }

  // PATCH /observations/:id
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body()
    body: {
      patientId?: string;
      heartRate?: number;
      systolicBP?: number;
      diastolicBP?: number;
      spo2?: number;
      temperature?: number;
      glucose?: number;
      source?: string;
      recordedAt?: string;
    },
  ) {
    return this.observationsService.update(id, body);
  }

  // DELETE /observations/:id
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.observationsService.remove(id);
  }
}
