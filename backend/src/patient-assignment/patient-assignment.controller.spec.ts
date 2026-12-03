import { Test, TestingModule } from '@nestjs/testing';
import { PatientAssignmentController } from './patient-assignment.controller.js';

describe('PatientAssignmentController', () => {
  let controller: PatientAssignmentController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PatientAssignmentController],
    }).compile();

    controller = module.get<PatientAssignmentController>(PatientAssignmentController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
