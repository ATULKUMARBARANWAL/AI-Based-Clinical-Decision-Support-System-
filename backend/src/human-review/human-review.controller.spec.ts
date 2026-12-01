import { Test, TestingModule } from '@nestjs/testing';
import { HumanReviewController } from './human-review.controller.js';

describe('HumanReviewController', () => {
  let controller: HumanReviewController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HumanReviewController],
    }).compile();

    controller = module.get<HumanReviewController>(HumanReviewController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
