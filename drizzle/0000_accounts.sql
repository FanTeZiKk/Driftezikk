CREATE TABLE dz_accounts (owner TEXT NOT NULL, name TEXT NOT NULL, salt TEXT NOT NULL, verifier TEXT NOT NULL, data TEXT NOT NULL, rev INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(owner,name));
--> statement-breakpoint
CREATE TABLE dz_sessions (token TEXT PRIMARY KEY, owner TEXT NOT NULL, name TEXT NOT NULL, expires INTEGER NOT NULL, FOREIGN KEY(owner,name) REFERENCES dz_accounts(owner,name));
--> statement-breakpoint
CREATE TABLE dz_limits (owner TEXT PRIMARY KEY, window_start INTEGER NOT NULL, attempts INTEGER NOT NULL);
