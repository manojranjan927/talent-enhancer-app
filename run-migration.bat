@echo off
set DATABASE_URL=postgresql://postgres:postgres@localhost:5432/talent_enhancer
npx prisma migrate deploy
pause
