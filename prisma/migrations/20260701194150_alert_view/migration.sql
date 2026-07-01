-- CreateTable
CREATE TABLE "AlertView" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "reportId" TEXT NOT NULL,
    "viewedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AlertView_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "AlertView_userId_reportId_key" ON "AlertView"("userId", "reportId");

-- AddForeignKey
ALTER TABLE "AlertView" ADD CONSTRAINT "AlertView_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AlertView" ADD CONSTRAINT "AlertView_reportId_fkey" FOREIGN KEY ("reportId") REFERENCES "PetReport"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
