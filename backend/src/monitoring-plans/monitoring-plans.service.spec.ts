import { Test, TestingModule } from '@nestjs/testing';
import { MonitoringPlansService } from './monitoring-plans.service.js';

describe('MonitoringPlansService', () => {
  let service: MonitoringPlansService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MonitoringPlansService],
    }).compile();

    service = module.get<MonitoringPlansService>(MonitoringPlansService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
