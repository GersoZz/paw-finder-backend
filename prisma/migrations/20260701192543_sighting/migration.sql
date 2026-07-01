-- CreateTable
CREATE TABLE "Sighting" (
    "id" TEXT NOT NULL,
    "reportId" TEXT,
    "photoUrl" TEXT NOT NULL,
    "lat" DOUBLE PRECISION NOT NULL,
    "lng" DOUBLE PRECISION NOT NULL,
    "note" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Sighting_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Sighting" ADD CONSTRAINT "Sighting_reportId_fkey" FOREIGN KEY ("reportId") REFERENCES "PetReport"("id") ON DELETE SET NULL ON UPDATE CASCADE;
