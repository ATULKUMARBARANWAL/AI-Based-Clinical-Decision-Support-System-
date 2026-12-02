
import {
  Body,
  Controller,
  Get,
  Post,
  Patch,
  Param,
  ParseUUIDPipe,
  UseGuards,
} from '@nestjs/common';

import { UsersService } from './users.service.js';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

import { UserRole } from '../generated/prisma/client.js';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // POST /users/doctors
  @Post('doctors')
  createDoctor(
    @Body()
    body: {
      name: string;
      email: string;
      password: string;
    },
  ) {
    return this.usersService.createDoctor(body);
  }

  // GET /users/doctors
  @Get('doctors')
  findAllDoctors() {
    return this.usersService.findAllDoctors();
  }

  // GET /users/doctors/:id
  @Get('doctors/:id')
  findDoctorById(
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.usersService.findDoctorById(id);
  }

  // PATCH /users/doctors/:id/status
  @Patch('doctors/:id/status')
  updateDoctorStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: { isActive: boolean },
  ) {
    return this.usersService.updateDoctorStatus(
      id,
      body.isActive,
    );
  }
}
