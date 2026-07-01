-- CreateEnum
CREATE TYPE "OrganizationType" AS ENUM ('NGO');

-- CreateTable
CREATE TABLE "Organization" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" "OrganizationType" NOT NULL DEFAULT 'NGO',
    "species" TEXT NOT NULL,
    "breed" TEXT,
    "description" TEXT NOT NULL,
    "contact" TEXT NOT NULL,
    "photoUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Organization_pkey" PRIMARY KEY ("id")
);
