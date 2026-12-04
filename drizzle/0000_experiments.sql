CREATE TABLE experiments (
 id TEXT PRIMARY KEY NOT NULL,
 owner TEXT NOT NULL,
 project TEXT NOT NULL,
 name TEXT NOT NULL,
 payload TEXT NOT NULL,
 created_at TEXT NOT NULL
);
--> statement-breakpoint
CREATE INDEX experiments_workspace ON experiments(owner,project,created_at);
