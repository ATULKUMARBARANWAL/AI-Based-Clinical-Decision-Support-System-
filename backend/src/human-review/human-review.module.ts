
import { Module } from '@nestjs/common';

import { HumanReviewController } from './human-review.controller.js';
import { HumanReviewService } from './human-review.service.js';

@Module({
  controllers: [HumanReviewController],
  providers: [HumanReviewService],
  exports: [HumanReviewService],
})
export class HumanReviewModule {}
