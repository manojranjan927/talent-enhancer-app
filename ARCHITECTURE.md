# Talent Enhancer Architecture

## App layers
- **Frontend**: Next.js App Router pages, responsive Tailwind UI, role-based dashboard modules
- **Backend**: Next.js route handlers for auth, reports, admin users, dashboard summary, materials
- **Database**: PostgreSQL accessed through Prisma ORM
- **Auth**: HTTP-only JWT cookie session

## Roles
- Admin: analytics, users, reports, settings
- Teacher: classes, materials, reports, settings
- Student: live classes, offline mode, progress, settings
- Parent: child progress, attendance, settings

## Recommended production services
- File storage: S3 / Cloudinary / UploadThing
- Email: Resend / SendGrid / SES
- Monitoring: Sentry + hosted logs
- Hosting: Vercel + Neon/Supabase/Railway

## Upgrade path
1. Add real uploads and signed URLs
2. Add quiz creation + submission endpoints
3. Add attendance marking UI and APIs
4. Add billing if selling subscriptions
5. Add multi-school tenancy if needed
