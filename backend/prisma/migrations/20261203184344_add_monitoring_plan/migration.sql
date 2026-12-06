-- CreateEnum
CREATE TYPE "MonitoringPlanStatus" AS ENUM ('DRAFT', 'ACTIVE', 'PAUSED', 'COMPLETED');

-- CreateEnum
CREATE TYPE "AlertSeverity" AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'URGENT');

-- CreateTable
CREATE TABLE "MonitoringPlan" (
    "id" TEXT NOT NULL,
    "patientId" TEXT NOT NULL,
    "planName" TEXT NOT NULL,
    "clinicalNotes" TEXT,
    "monitoringFrequency" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3),
    "nextReviewDate" TIMESTAMP(3),
    "minHeartRate" DOUBLE PRECISION,
    "maxHeartRate" DOUBLE PRECISION,
    "minSystolicBP" INTEGER,
    "maxSystolicBP" INTEGER,
    "minDiastolicBP" INTEGER,
    "maxDiastolicBP" INTEGER,
    "minSpo2" DOUBLE PRECISION,
    "minTemperature" DOUBLE PRECISION,
    "maxTemperature" DOUBLE PRECISION,
    "minGlucose" DOUBLE PRECISION,
    "maxGlucose" DOUBLE PRECISION,
    "alertSeverity" "AlertSeverity" NOT NULL DEFAULT 'MEDIUM',
    "escalationRequired" BOOLEAN NOT NULL DEFAULT true,
    "escalationContact" TEXT,
    "escalationInstructions" TEXT,
    "careInstructions" TEXT,
    "patientNotification" BOOLEAN NOT NULL DEFAULT false,
    "status" "MonitoringPlanStatus" NOT NULL DEFAULT 'DRAFT',
    "approvedBy" TEXT,
    "approvedAt" TIMESTAMP(3),
    "clinicianRemarks" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MonitoringPlan_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "MonitoringPlan_patientId_idx" ON "MonitoringPlan"("patientId");

-- CreateIndex
CREATE INDEX "MonitoringPlan_status_idx" ON "MonitoringPlan"("status");

-- CreateIndex
CREATE INDEX "MonitoringPlan_startDate_endDate_idx" ON "MonitoringPlan"("startDate", "endDate");

-- AddForeignKey
ALTER TABLE "MonitoringPlan" ADD CONSTRAINT "MonitoringPlan_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE CASCADE ON UPDATE CASCADE;
