
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';

import { PatientsService } from './patients.service.js';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

import { UserRole } from '../generated/prisma/client.js';

@Controller('patients')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
export class PatientsController {
  constructor(
    private readonly patientsService: PatientsService,
  ) {}

  // POST /patients - Admin creates patient
  @Post()
  create(
    @Body()
    body: {
      name: string;
      age: number;
      gender: string;
    },
  ) {
    return this.patientsService.create(body);
  }

  // GET /patients - Admin views all patients
  @Get()
  findAll() {
    return this.patientsService.findAll();
  }

  // GET /patients/:id - Admin views patient
  @Get(':id')
  findOne(
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.patientsService.findOne(id);
  }

  // DELETE /patients/:id - Admin deletes patient
  @Delete(':id')
  remove(
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.patientsService.remove(id);
  }

  // PATCH /patients/:id - Admin updates patient
  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body()
    body: {
      name?: string;
      age?: number;
      gender?: string;
    },
  ) {
    return this.patientsService.update(id, body);
  }
}
