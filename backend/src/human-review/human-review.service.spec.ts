import { Test, TestingModule } from '@nestjs/testing';
import { HumanReviewService } from './human-review.service.js';

describe('HumanReviewService', () => {
  let service: HumanReviewService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [HumanReviewService],
    }).compile();

    service = module.get<HumanReviewService>(HumanReviewService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
