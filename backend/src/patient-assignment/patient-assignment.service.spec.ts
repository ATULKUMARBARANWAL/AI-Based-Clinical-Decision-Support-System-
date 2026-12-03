import { Test, TestingModule } from '@nestjs/testing';
import { PatientAssignmentService } from './patient-assignment.service.js';

describe('PatientAssignmentService', () => {
  let service: PatientAssignmentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PatientAssignmentService],
    }).compile();

    service = module.get<PatientAssignmentService>(PatientAssignmentService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
