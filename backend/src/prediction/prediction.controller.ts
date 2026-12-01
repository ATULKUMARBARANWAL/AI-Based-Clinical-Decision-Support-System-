
import {
  Body,
  Controller,
  Post,
  Param,
} from '@nestjs/common';

import { PredictionService } from './prediction.service.js';

interface PatientSymptomsInput {
  Fever: string;
  Cough: string;
  Fatigue: string;
  'Difficulty Breathing': string;
  'Blood Pressure': string;
  'Cholesterol Level': string;
}

@Controller('prediction')
export class PredictionController {
  constructor(
    private readonly predictionService: PredictionService,
  ) {}

  // POST /prediction/predict
  @Post('predict')
  predict(
    @Body()
    body: {
      Fever: string;
      Cough: string;
      Fatigue: string;
      'Difficulty Breathing': string;
      Age: number;
      Gender: string;
      'Blood Pressure': string;
      'Cholesterol Level': string;
    },
  ) {
    return this.predictionService.predict(body);
  }

  // POST /prediction/workflow
  @Post('workflow')
  runWorkflow(
    @Body()
    body: {
      Fever: string;
      Cough: string;
      Fatigue: string;
      'Difficulty Breathing': string;
      Age: number;
      Gender: string;
      'Blood Pressure': string;
      'Cholesterol Level': string;
    },
  ) {
    return this.predictionService.runWorkflow(body);
  }

  // POST /prediction/workflow/:patientId
  @Post('workflow/:patientId')
  runPatientWorkflow(
    @Param('patientId') patientId: string,
    @Body() body: PatientSymptomsInput,
  ) {
    return this.predictionService.runPatientWorkflow(
      patientId,
      body,
    );
  }
}
