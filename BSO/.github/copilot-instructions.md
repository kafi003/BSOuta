# BSO UTA Website - AI Coding Agent Instructions

## Project Overview
Full-stack website for Bangladesh Student Organization (BSO) at University of Texas at Arlington. A community platform with cultural identity, member management, alumni networking, and administrative features.

## Architecture

### Tech Stack
- **Frontend**: Next.js 14+ (App Router), React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, tRPC for type-safe APIs
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js (JWT + OAuth)
- **Real-time**: Socket.io for messaging/calls
- **Media**: AWS S3 or Cloudinary for photos/videos
- **AI**: OpenAI API for chatbot assistance
- **Payments**: Stripe for membership fees

### Key Components
- **Public Site**: Cultural showcase, events calendar, about BSO
- **Member Portal**: Three user roles (Admin, Current Student, Alumni)
- **Communication Hub**: Text messaging, voice/video calls (WebRTC)
- **Resume Bank**: Privacy-controlled document sharing
- **Media Gallery**: Event photos/videos with admin moderation
- **AI Chatbot**: Context-aware assistance for members

## Design Theme

### Bangladesh Cultural Identity
- **Colors**: Green (#006A4E) and Red (#F42A41) from Bangladesh flag
- **Typography**: Use Bengali-inspired fonts (e.g., Baloo Da 2, Hind Siliguri for Bengali text)
- **Imagery**: Shaheed Minar, Jatiyo Sriti Soudho, traditional patterns (nakshi kantha)
- **Cultural Elements**: Integrate Bengali typography, traditional art motifs

### UI/UX Patterns
- Responsive mobile-first design
- Dark mode support respecting flag colors
- Accessibility (WCAG 2.1 AA compliance)
- Progressive Web App (PWA) capabilities

## Project Structure
```
/app                    # Next.js app directory
  /(public)            # Public pages (landing, about, events)
  /(auth)              # Auth pages (login, register)
  /(dashboard)         # Protected member areas
    /admin             # Admin panel
    /student           # Current student portal
    /alumni            # Alumni portal
  /api                 # API routes
/components
  /ui                  # Reusable UI components
  /features            # Feature-specific components
/lib
  /prisma              # Database schema and client
  /auth                # Auth utilities
  /socket              # Real-time communication
/public
  /images              # Static images
  /fonts               # Bengali fonts
```

## Database Schema Patterns

### User Model
```prisma
model User {
  id          String   @id @default(cuid())
  email       String   @unique
  role        Role     @default(STUDENT)
  profile     Profile?
  resume      Resume?
  visibility  VisibilitySettings?
}

enum Role {
  ADMIN
  STUDENT
  ALUMNI
}
```

### Key Relationships
- Users → Profiles (1:1)
- Users → Messages (1:many)
- Events → Media (1:many)
- Alumni → JobPostings (1:many)

## Critical Workflows

### Development
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Database operations
npx prisma generate
npx prisma migrate dev
npx prisma studio

# Type checking
npm run type-check
```

### Authentication Flow
1. NextAuth.js handles all auth (Google OAuth + credentials)
2. JWT tokens store role and permissions
3. Middleware protects routes based on role
4. Use `useSession()` hook in client components

### Real-time Communication
- Socket.io server in `/api/socket/route.ts`
- WebRTC for video/voice calls
- Message persistence in PostgreSQL
- Online presence tracking

## Project-Specific Conventions

### File Naming
- Components: PascalCase (`EventCard.tsx`)
- Utilities: camelCase (`formatBengaliDate.ts`)
- API routes: kebab-case (`/api/alumni-jobs`)

### State Management
- Server state: React Server Components + tRPC
- Client state: Zustand for complex UI state
- Form state: React Hook Form + Zod validation

### Privacy Controls
Resume visibility levels:
```typescript
enum Visibility {
  PRIVATE,      // Only me
  ALUMNI_ONLY,  // Current students + alumni
  PUBLIC        // Everyone including admins
}
```

### Bengali Text Handling
- Store both English and Bengali versions
- Use `next-intl` for i18n
- Bengali font loading via `next/font`

## Key Features Implementation

### Resume Bank
- S3/Cloudinary upload with signed URLs
- Prisma model tracks visibility settings
- API checks permissions before serving

### Events Calendar
- Admin CRUD via `/app/(dashboard)/admin/events`
- Public view at `/events`
- iCal export for calendar apps

### Payment Integration
- Stripe Checkout for membership fees
- Webhook handler at `/api/webhooks/stripe`
- Admin dashboard shows payment status

### AI Chatbot
- OpenAI Assistant API
- Context: BSO info, UTA resources, immigration help
- Rate limiting per user

## Security Patterns
- CSRF protection via NextAuth
- Rate limiting on API routes (upstash/ratelimit)
- Input validation with Zod schemas
- Sanitize user-uploaded content
- Role-based access control (RBAC) middleware

## External Services
- **Stripe**: Payment processing
- **AWS S3/Cloudinary**: Media storage
- **OpenAI**: AI chatbot
- **Twilio**: SMS notifications (optional)
- **SendGrid**: Email notifications

## Testing Strategy
- Unit: Vitest for utilities
- Integration: Playwright for E2E
- API: Test API routes with MSW mocks

## Deployment
- Vercel (recommended for Next.js)
- Environment variables in `.env.local`
- Database: Neon or Supabase (managed Postgres)

## Common Patterns

### Fetching with tRPC
```typescript
const { data: events } = trpc.events.getUpcoming.useQuery();
```

### Protected Route
```typescript
export default async function AlumniPage() {
  const session = await getServerSession();
  if (session?.user.role !== 'ALUMNI') redirect('/');
  // ... page content
}
```

### Bangladesh-themed Component
```typescript
<div className="border-l-4 border-[#F42A41] bg-gradient-to-r from-[#006A4E]/10">
  {/* Content with flag colors */}
</div>
```

## Resources
- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Schema Reference](https://www.prisma.io/docs/reference/api-reference/prisma-schema-reference)
- [WebRTC Guide](https://webrtc.org/getting-started/overview)
- Bangladesh Flag Color Codes: Green `#006A4E`, Red `#F42A41`
