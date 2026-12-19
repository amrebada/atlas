-- 0007_project_has_remote.sql
-- Whether the repo has any git remote configured. Lets the UI tell a
-- local-only repo apart from one that is in sync with its upstream (both
-- report ahead = behind = 0).
--
-- Nullable on purpose: NULL means "unknown" (not a git repo, or the git
-- refresh hasn't run yet), so existing rows don't flash a "local only"
-- badge before the first status read fills in 0 / 1.

ALTER TABLE projects ADD COLUMN has_remote INTEGER;
