-- Migration number: 0001 	 2026-12-05T08:23:27.159Z
CREATE TABLE IF NOT EXISTS [users] (
  "id" INTEGER PRIMARY KEY,
  "firstName" TEXT DEFAULT NULL,
  "fullName" TEXT DEFAULT NULL,
  "gender" UNSIGNED INTEGER NOT NULL DEFAULT 0,
  "registrationTimestamp" UNSIGNED INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS [emails] (
  "address" TEXT NOT NULL,
  "userId" UNSIGNED INTEGER NOT NULL,
  PRIMARY KEY(`address`),
  FOREIGN KEY(`userId`) REFERENCES users(`id`) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_emails_userId
ON emails(`userId`);

CREATE TABLE IF NOT EXISTS [oauth] (
  "userId" UNSIGNED INTEGER NOT NULL,
  "oAuthProvider" UNSIGNED INTEGER NOT NULL,
  "oAuthId" TEXT NOT NULL,
  FOREIGN KEY(`userId`) REFERENCES users(`id`) ON DELETE CASCADE,
  UNIQUE(`oAuthProvider`, `oAuthId`)
);

CREATE INDEX IF NOT EXISTS idx_oauth_oAuthProvider_oAuthId
ON oauth(`oAuthProvider`, `oAuthId`);

CREATE INDEX IF NOT EXISTS idx_oauth_userId
ON oauth(`userId`);
