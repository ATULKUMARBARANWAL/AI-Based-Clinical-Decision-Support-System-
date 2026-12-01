
import {
  Injectable,
  BadGatewayException,
  NotFoundException,
} from '@nestjs/common';

import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { PrismaService } from '../prisma/prisma.service.js';

interface PatientSymptomsInput {
  Fever: string;
  Cough: string;
  Fatigue: string;
  'Difficulty Breathing': string;
  'Blood Pressure': string;
  'Cholesterol Level': string;
}

@Injectable()
export class PredictionService {
  private readonly pythonApiUrl = 'http://127.0.0.1:8000';

  constructor(
    private readonly httpService: HttpService,
    private readonly prisma: PrismaService,
  ) {}

  // ==========================================
  // DIRECT ML PREDICTION
  // ==========================================

  async predict(patientData: {
    Fever: string;
    Cough: string;
    Fatigue: string;
    'Difficulty Breathing': string;
    Age: number;
    Gender: string;
    'Blood Pressure': string;
    'Cholesterol Level': string;
  }) {
    try {
      const response = await firstValueFrom(
        this.httpService.post(
          `${this.pythonApiUrl}/predict`,
          patientData,
        ),
      );

      return response.data;
    } catch (error: any) {
      console.error(
        'Python prediction error:',
        error.response?.data || error.message,
      );

      throw new BadGatewayException(
        'Python ML prediction service is unavailable',
      );
    }
  }

  // ==========================================
  // DIRECT AI AGENT WORKFLOW
  // ==========================================

  async runWorkflow(patientData: {
    Fever: string;
    Cough: string;
    Fatigue: string;
    'Difficulty Breathing': string;
    Age: number;
    Gender: string;
    'Blood Pressure': string;
    'Cholesterol Level': string;
  }) {
    try {
      const response = await firstValueFrom(
        this.httpService.post(
          `${this.pythonApiUrl}/agent-workflow`,
          patientData,
        ),
      );

      return response.data;
    } catch (error: any) {
      console.error(
        'Python workflow error:',
        error.response?.data || error.message,
      );

      throw new BadGatewayException(
        'Python AI agent workflow service is unavailable',
      );
    }
  }

  // ==========================================
  // POSTGRESQL -> PYTHON AI AGENT WORKFLOW
  // ==========================================

  async runPatientWorkflow(
    patientId: string,
    input: PatientSymptomsInput,
  ) {
    // =====================================
    // STEP 1: FETCH PATIENT
    // =====================================

    const patient = await this.prisma.patient.findUnique({
      where: { id: patientId },
    });

    if (!patient) {
      throw new NotFoundException('Patient not found');
    }

    // =====================================
    // STEP 2: FETCH LATEST 10 OBSERVATIONS
    // =====================================

    const observations =
      await this.prisma.clinicalObservation.findMany({
        where: { patientId },
        orderBy: { recordedAt: 'desc' },
        take: 10,
      });

    const observation = observations[0] ?? null;

    // =====================================
    // STEP 3: PREPARE PYTHON PAYLOAD
    // =====================================

    const patientData = {
      // Patient identity
      patient_id: patient.id,
      patient_name: patient.name,

      // Patient information
      Fever: input.Fever,
      Cough: input.Cough,
      Fatigue: input.Fatigue,
      'Difficulty Breathing': input['Difficulty Breathing'],
      Age: patient.age,
      Gender: patient.gender,
      'Blood Pressure': input['Blood Pressure'],
      'Cholesterol Level': input['Cholesterol Level'],

      // Latest clinical observation
      observation_data: observation
        ? {
            heartRate: observation.heartRate,
            systolicBP: observation.systolicBP,
            diastolicBP: observation.diastolicBP,
            spo2: observation.spo2,
            temperature: observation.temperature,
            glucose: observation.glucose,
            recordedAt: observation.recordedAt.toISOString(),
          }
        : null,

      // Observation history for Trend Analysis Agent
      observation_history: observations.map((item) => ({
        heartRate: item.heartRate,
        systolicBP: item.systolicBP,
        diastolicBP: item.diastolicBP,
        spo2: item.spo2,
        temperature: item.temperature,
        glucose: item.glucose,
        recordedAt: item.recordedAt.toISOString(),
      })),
    };

    // =====================================
    // STEP 4: LOG OUTGOING PAYLOAD
    // =====================================

    console.log(
      'Payload sent to Python:',
      JSON.stringify(patientData, null, 2),
    );

    // =====================================
    // STEP 5: SEND DATA TO PYTHON AI SERVICE
    // =====================================

    try {
      const response = await firstValueFrom(
        this.httpService.post(
          `${this.pythonApiUrl}/agent-workflow`,
          patientData,
        ),
      );

      // =====================================
      // STEP 6: RETURN COMPLETE RESPONSE
      // =====================================

      return {
        status: 'success',

        patient: {
          id: patient.id,
          name: patient.name,
          age: patient.age,
          gender: patient.gender,
        },

        observationFound: observation !== null,

        observationsSent: observations.length,

        result: response.data,
      };

    } catch (error: any) {
      console.error('Python API status:', error.response?.status);

      console.error(
        'Python validation details:',
        JSON.stringify(error.response?.data, null, 2),
      );

      console.error('Python error message:', error.message);

      throw new BadGatewayException(
        'Python AI agent workflow service is unavailable',
      );
    }
  }
}
