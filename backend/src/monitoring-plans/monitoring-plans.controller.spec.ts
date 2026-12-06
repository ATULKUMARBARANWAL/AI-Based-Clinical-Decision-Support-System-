import { Test, TestingModule } from '@nestjs/testing';
import { MonitoringPlansController } from './monitoring-plans.controller.js';

describe('MonitoringPlansController', () => {
  let controller: MonitoringPlansController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MonitoringPlansController],
    }).compile();

    controller = module.get<MonitoringPlansController>(MonitoringPlansController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
