-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_ServicePage" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "type" TEXT NOT NULL,
    "locale" TEXT NOT NULL DEFAULT 'en',
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "seo" JSONB NOT NULL,
    "blocks" JSONB NOT NULL,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_ServicePage" ("blocks", "createdAt", "id", "published", "seo", "slug", "title", "type", "updatedAt") SELECT "blocks", "createdAt", "id", "published", "seo", "slug", "title", "type", "updatedAt" FROM "ServicePage";
DROP TABLE "ServicePage";
ALTER TABLE "new_ServicePage" RENAME TO "ServicePage";
CREATE INDEX "ServicePage_type_locale_idx" ON "ServicePage"("type", "locale");
CREATE UNIQUE INDEX "ServicePage_type_slug_locale_key" ON "ServicePage"("type", "slug", "locale");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
