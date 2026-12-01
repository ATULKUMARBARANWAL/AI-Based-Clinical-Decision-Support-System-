import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';

import { PredictionController } from './prediction.controller.js';
import { PredictionService } from './prediction.service.js';

@Module({
  imports: [
    HttpModule.register({
      timeout: 10000,
      maxRedirects: 5,
    }),
  ],
  controllers: [PredictionController],
  providers: [PredictionService],
})
export class PredictionModule {}