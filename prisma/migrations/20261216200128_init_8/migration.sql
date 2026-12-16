-- CreateTable
CREATE TABLE "ResourcePage" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "type" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "excerpt" TEXT,
    "imageUrl" TEXT,
    "fileUrl" TEXT,
    "content" JSONB NOT NULL,
    "author" JSONB,
    "tags" JSONB,
    "seo" JSONB,
    "metadata" JSONB,
    "publishedAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE INDEX "ResourcePage_type_publishedAt_idx" ON "ResourcePage"("type", "publishedAt");

-- CreateIndex
CREATE UNIQUE INDEX "ResourcePage_type_slug_key" ON "ResourcePage"("type", "slug");
