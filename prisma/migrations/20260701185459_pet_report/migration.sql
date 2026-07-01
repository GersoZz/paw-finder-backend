-- CreateEnum
CREATE TYPE "ReportStatus" AS ENUM ('LOST', 'SPOTTED', 'REUNITED', 'CLOSED');

-- CreateTable
CREATE TABLE "PetReport" (
    "id" TEXT NOT NULL,
    "ownerId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "species" TEXT NOT NULL,
    "breed" TEXT,
    "description" TEXT NOT NULL,
    "photoUrl" TEXT NOT NULL,
    "lat" DOUBLE PRECISION NOT NULL,
    "lng" DOUBLE PRECISION NOT NULL,
    "status" "ReportStatus" NOT NULL DEFAULT 'LOST',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PetReport_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "PetReport" ADD CONSTRAINT "PetReport_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
