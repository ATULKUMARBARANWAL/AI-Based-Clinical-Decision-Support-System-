-- CreateTable
CREATE TABLE "ClinicalObservation" (
    "id" TEXT NOT NULL,
    "patientId" TEXT NOT NULL,
    "heartRate" DOUBLE PRECISION,
    "systolicBP" INTEGER,
    "diastolicBP" INTEGER,
    "spo2" DOUBLE PRECISION,
    "temperature" DOUBLE PRECISION,
    "glucose" DOUBLE PRECISION,
    "source" TEXT NOT NULL DEFAULT 'manual',
    "recordedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ClinicalObservation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ClinicalObservation_patientId_recordedAt_idx" ON "ClinicalObservation"("patientId", "recordedAt");

-- AddForeignKey
ALTER TABLE "ClinicalObservation" ADD CONSTRAINT "ClinicalObservation_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE CASCADE ON UPDATE CASCADE;
