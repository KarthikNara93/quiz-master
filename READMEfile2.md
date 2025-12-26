# Unused Files and Folders

The following files and folders have no impact on the project if deleted, as they are not used or referenced in the codebase:

## Build Artifacts and Cache
- `.next/` - Next.js build output directory
- `build/` - Build output directory
- `tsconfig.tsbuildinfo` - TypeScript build cache file

## Unused Database Files
- `dev.db` - Development database file (referenced in README but not used in code)
- `quiz.sqlite` - SQLite database file (only used by check-db.js which is unused)
- `app/Questions__.db` - Unused database file in app directory
- `app/quiz.db` - Unused database file in app directory

## Unused Scripts
- `check-db.js` - Standalone script for checking database (not referenced or executed in the project)
- `scripts/import-questions.js` - Script for importing questions (not referenced or executed in the project)

These files can be safely deleted without affecting the project's functionality.