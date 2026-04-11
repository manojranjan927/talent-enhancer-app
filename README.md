# Talent Enhancer Full-Stack Starter

A production-style responsive learning platform starter built from the Talent Enhancer prototype. This repository uses a single **Next.js App Router** codebase for frontend pages and backend API routes, **Prisma ORM** for data access, and **PostgreSQL** for production deployment.

## What is included

- Responsive UI for desktop and mobile
- Role-based login for **Admin**, **Teacher**, **Student**, and **Parent**
- Protected dashboard routes with cookie-based JWT sessions
- Prisma schema for:
  - users and roles
  - students, teachers, parents
  - classes and enrollments
  - materials
  - quizzes and attempts
  - attendance
- Seed data and demo accounts
- API routes for login, logout, dashboard summaries, materials, and admin users


## Premium additions in this package

- Reports dashboard and `/api/reports` endpoint
- Settings screen for deployment customization
- Dockerfile and docker-compose for self-hosting
- Web app manifest for PWA-friendly extension
- Architecture handoff document

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Prisma ORM
- PostgreSQL
- JWT auth with secure HTTP-only cookies
- bcrypt password hashing
- zod request validation

## Local setup

1. Install dependencies

```bash
npm install
```

2. Copy environment variables

```bash
cp .env.example .env
```

3. Start PostgreSQL and update `DATABASE_URL` in `.env`

Example:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/talent_enhancer?schema=public"
JWT_SECRET="replace-with-a-very-long-random-secret"
```

4. Create the database schema

```bash
npx prisma migrate dev --name init
```

5. Seed demo data

```bash
npm run seed
```

6. Run development server

```bash
npm run dev
```

Open `http://localhost:3000`

## Demo accounts

- Admin: `admin@talentenhancer.in` / `Admin@12345`
- Teacher: `teacher@talentenhancer.in` / `Teacher@12345`
- Student: `student@talentenhancer.in` / `Student@12345`
- Parent: `parent@talentenhancer.in` / `Parent@12345`

## Production deployment flow

### Option 1: Vercel + managed PostgreSQL

1. Push the repository to GitHub
2. Import the repository into Vercel
3. Add environment variables:
   - `DATABASE_URL`
   - `JWT_SECRET`
   - `NEXT_PUBLIC_BASE_URL`
4. Provision PostgreSQL from Neon, Supabase, Railway, Prisma Postgres, or another managed provider
5. Run migrations during deployment:

```bash
npx prisma migrate deploy
```

6. Seed optional starter data after first deployment

### Option 2: Docker + VPS

Create a Dockerfile and deploy behind Nginx/Caddy with HTTPS. Recommended for custom hosting or school/private deployments.

## Recommended production upgrades

This starter is production-style, but for a real launch you should still add:

- object storage for uploaded files such as S3 / Cloudinary / UploadThing
- rate limiting for auth and API routes
- audit logs
- email delivery for password resets and invitations
- background jobs for notifications and report generation
- monitoring and logging
- automated tests
- CI/CD pipeline
- finer-grained permissions if schools need branch / class / franchise separation
- PWA caching if you want stronger offline support on mobile

## Suggested next implementation phases

### Phase 1
- Finalize visual branding
- Add logo assets
- Add real file upload flow
- Add class creation UI
- Add quiz creation UI

### Phase 2
- Add attendance marking UI
- Add parent remark system
- Add notifications
- Add reporting exports

### Phase 3
- Add subscription / billing
- Add analytics filters
- Add school multi-tenant support
- Add native app wrapper if needed

## API summary

- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/dashboard/summary`
- `GET /api/materials`
- `POST /api/materials`
- `GET /api/admin/users`

## Notes

- This repo keeps auth simple and stable with JWT cookies rather than tying you to a beta auth adapter.
- The mobile UI is responsive and includes bottom navigation.
- The backend is intentionally structured so you can expand each role into more detailed modules.



## Extra files included

- `ARCHITECTURE.md`
- `Dockerfile`
- `docker-compose.yml`
- `app/manifest.webmanifest`
