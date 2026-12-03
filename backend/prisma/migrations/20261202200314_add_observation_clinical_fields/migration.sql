-- CreateEnum
CREATE TYPE "BloodPressureCategory" AS ENUM ('LOW', 'NORMAL', 'HIGH');

-- CreateEnum
CREATE TYPE "CholesterolLevel" AS ENUM ('LOW', 'NORMAL', 'HIGH');

-- CreateEnum
CREATE TYPE "SleepQuality" AS ENUM ('POOR', 'AVERAGE', 'GOOD');

-- CreateEnum
CREATE TYPE "ActivityLevel" AS ENUM ('LOW', 'MODERATE', 'HIGH');

-- CreateEnum
CREATE TYPE "MedicationAdherence" AS ENUM ('TAKEN', 'MISSED', 'NOT_APPLICABLE');

-- AlterTable
ALTER TABLE "ClinicalObservation" ADD COLUMN     "activityLevel" "ActivityLevel",
ADD COLUMN     "additionalSymptoms" TEXT,
ADD COLUMN     "bloodPressureCategory" "BloodPressureCategory",
ADD COLUMN     "cholesterolLevel" "CholesterolLevel",
ADD COLUMN     "clinicalNotes" TEXT,
ADD COLUMN     "cough" BOOLEAN,
ADD COLUMN     "difficultyBreathing" BOOLEAN,
ADD COLUMN     "fatigue" BOOLEAN,
ADD COLUMN     "fever" BOOLEAN,
ADD COLUMN     "medicationAdherence" "MedicationAdherence",
ADD COLUMN     "medicationName" TEXT,
ADD COLUMN     "painLevel" INTEGER,
ADD COLUMN     "sleepQuality" "SleepQuality";
