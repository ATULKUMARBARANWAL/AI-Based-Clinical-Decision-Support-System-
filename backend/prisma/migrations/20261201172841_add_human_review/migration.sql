-- CreateEnum
CREATE TYPE "ReviewStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED', 'ADDITIONAL_REVIEW_REQUIRED');

-- CreateTable
CREATE TABLE "HumanReview" (
    "id" TEXT NOT NULL,
    "patientId" TEXT NOT NULL,
    "modelClassification" TEXT,
    "totalAlerts" INTEGER NOT NULL DEFAULT 0,
    "totalExplanations" INTEGER NOT NULL DEFAULT 0,
    "reviewStatus" "ReviewStatus" NOT NULL DEFAULT 'PENDING',
    "escalationRequired" BOOLEAN NOT NULL DEFAULT true,
    "escalationReason" TEXT,
    "clinicianId" TEXT,
    "clinicianRemarks" TEXT,
    "reviewedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HumanReview_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "HumanReview_patientId_idx" ON "HumanReview"("patientId");

-- CreateIndex
CREATE INDEX "HumanReview_reviewStatus_idx" ON "HumanReview"("reviewStatus");

-- CreateIndex
CREATE INDEX "HumanReview_createdAt_idx" ON "HumanReview"("createdAt");

-- AddForeignKey
ALTER TABLE "HumanReview" ADD CONSTRAINT "HumanReview_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE CASCADE ON UPDATE CASCADE;
