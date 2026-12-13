-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Popup" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "imageUrl" TEXT,
    "redirectUrl" TEXT,
    "size" TEXT NOT NULL DEFAULT 'SMALL',
    "hasForm" BOOLEAN NOT NULL DEFAULT false,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "ipAddress" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "delaySeconds" INTEGER NOT NULL DEFAULT 10,
    "viewCount" INTEGER NOT NULL DEFAULT 0,
    "clickCount" INTEGER NOT NULL DEFAULT 0,
    "closeCount" INTEGER NOT NULL DEFAULT 0,
    "leadCount" INTEGER NOT NULL DEFAULT 0,
    "LeadEmail" TEXT,
    "LeadRole" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Popup" ("LeadEmail", "LeadRole", "clickCount", "closeCount", "createdAt", "description", "hasForm", "id", "imageUrl", "ipAddress", "isActive", "leadCount", "redirectUrl", "size", "title", "updatedAt", "viewCount") SELECT "LeadEmail", "LeadRole", "clickCount", "closeCount", "createdAt", "description", "hasForm", "id", "imageUrl", "ipAddress", "isActive", "leadCount", "redirectUrl", "size", "title", "updatedAt", "viewCount" FROM "Popup";
DROP TABLE "Popup";
ALTER TABLE "new_Popup" RENAME TO "Popup";
CREATE INDEX "Popup_isActive_ipAddress_idx" ON "Popup"("isActive", "ipAddress");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
