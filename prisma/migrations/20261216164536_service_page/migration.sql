-- CreateTable
CREATE TABLE "ServicePage" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "type" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "seo" JSONB NOT NULL,
    "blocks" JSONB NOT NULL,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE INDEX "ServicePage_type_idx" ON "ServicePage"("type");

-- CreateIndex
CREATE UNIQUE INDEX "ServicePage_type_slug_key" ON "ServicePage"("type", "slug");
