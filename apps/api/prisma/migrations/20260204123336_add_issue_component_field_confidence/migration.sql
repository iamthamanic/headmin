-- AlterTable
ALTER TABLE "Issue" ADD COLUMN     "component" TEXT,
ADD COLUMN     "confidence" DOUBLE PRECISION,
ADD COLUMN     "field" TEXT;

-- CreateIndex
CREATE INDEX "Issue_status_idx" ON "Issue"("status");
