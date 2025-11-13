# BSO UTA Website - Architecture Overview

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT BROWSER                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐            │
│  │   Public    │  │    Auth     │  │  Dashboard  │            │
│  │   Pages     │  │    Pages    │  │   (RBAC)    │            │
│  └─────────────┘  └─────────────┘  └─────────────┘            │
│         │                │                  │                   │
│         └────────────────┴──────────────────┘                   │
│                         │                                        │
│                 ┌───────▼───────┐                              │
│                 │   Next.js      │                              │
│                 │  App Router    │                              │
│                 └───────┬────────┘                              │
└─────────────────────────┼────────────────────────────────────────┘
                          │
                          │ HTTPS
                          │
┌─────────────────────────▼────────────────────────────────────────┐
│                      NEXT.JS SERVER                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                     Middleware Layer                      │  │
│  │  • Authentication Check (NextAuth)                       │  │
│  │  • Role-Based Access Control (Admin/Student/Alumni)      │  │
│  │  • Route Protection                                      │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐           │
│  │  API Routes │  │   tRPC      │  │  Server     │           │
│  │             │  │   Router    │  │  Components │           │
│  └─────────────┘  └─────────────┘  └─────────────┘           │
│         │                │                  │                   │
│         └────────────────┴──────────────────┘                   │
│                         │                                        │
└─────────────────────────┼────────────────────────────────────────┘
                          │
            ┌─────────────┼─────────────┐
            │             │             │
            ▼             ▼             ▼
    ┌───────────┐  ┌───────────┐  ┌───────────┐
    │ PostgreSQL│  │ Socket.io │  │  External │
    │ (Prisma)  │  │  Server   │  │  Services │
    └───────────┘  └───────────┘  └───────────┘
         │              │                │
         │              │                ├─ Stripe (Payments)
         │              │                ├─ OpenAI (Chatbot)
         │              │                ├─ AWS S3 (Files)
         │              │                └─ SendGrid (Email)
         │              │
         │              └─ Real-time Communication
         │                 • Text Messages
         │                 • Presence
         │
         └─ Data Persistence
            • Users & Profiles
            • Events & Media
            • Messages & Jobs
            • Payments & Resumes
```

## 🔄 User Flow Diagrams

### Authentication Flow
```
┌─────────┐
│  User   │
└────┬────┘
     │
     ▼
┌─────────────────┐
│  Visit Website  │
└────┬────────────┘
     │
     ▼
┌──────────────────┐      Yes      ┌──────────────┐
│ Authenticated?   ├──────────────►│  Dashboard   │
└────┬─────────────┘                └──────────────┘
     │ No
     ▼
┌──────────────────┐
│  Login/Register  │
└────┬─────────────┘
     │
     ├─────────────┬─────────────┐
     ▼             ▼             ▼
┌─────────┐  ┌──────────┐  ┌──────────┐
│  Email  │  │  Google  │  │  Other   │
│  +Pwd   │  │  OAuth   │  │  OAuth   │
└────┬────┘  └────┬─────┘  └────┬─────┘
     │            │             │
     └────────────┴─────────────┘
                  │
                  ▼
         ┌────────────────┐
         │  NextAuth.js   │
         │  Creates JWT   │
         └────────┬────────┘
                  │
                  ▼
         ┌────────────────┐
         │  Role Assigned │
         │ Admin/Student/ │
         │    Alumni      │
         └────────┬────────┘
                  │
                  ▼
         ┌────────────────┐
         │   Redirect to  │
         │   Dashboard    │
         └────────────────┘
```

### Role-Based Access
```
┌──────────────┐
│  User Logs   │
│     In       │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ Check Role   │
└──────┬───────┘
       │
       ├─────────────┬─────────────┐
       ▼             ▼             ▼
┌───────────┐  ┌──────────┐  ┌──────────┐
│   ADMIN   │  │ STUDENT  │  │  ALUMNI  │
└─────┬─────┘  └─────┬────┘  └─────┬────┘
      │              │             │
      ▼              ▼             ▼
┌──────────────────────────────────────┐
│          Access Controls             │
├──────────────────────────────────────┤
│ Admin:                               │
│  ✓ All permissions                   │
│  ✓ User management                   │
│  ✓ Event CRUD                        │
│  ✓ Media approval                    │
│  ✓ Payment tracking                  │
│  ✓ Site settings                     │
│                                      │
│ Student:                             │
│  ✓ View/edit own profile             │
│  ✓ Upload resume                     │
│  ✓ Browse jobs                       │
│  ✓ Message alumni                    │
│  ✓ RSVP events                       │
│  ✗ Admin panel                       │
│                                      │
│ Alumni:                              │
│  ✓ View/edit own profile             │
│  ✓ Post jobs                         │
│  ✓ Message students                  │
│  ✓ View resumes (if permitted)       │
│  ✓ RSVP events                       │
│  ✗ Admin panel                       │
└──────────────────────────────────────┘
```

### Resume Privacy Flow
```
┌──────────────┐
│   Student    │
│  Uploads     │
│   Resume     │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ Select       │
│ Visibility   │
└──────┬───────┘
       │
       ├──────────┬──────────┐
       ▼          ▼          ▼
┌──────────┐ ┌──────────┐ ┌──────────┐
│ PRIVATE  │ │  ALUMNI  │ │  PUBLIC  │
│          │ │   ONLY   │ │          │
└────┬─────┘ └────┬─────┘ └────┬─────┘
     │            │            │
     ▼            ▼            ▼
┌──────────────────────────────────┐
│      Who Can Access?             │
├──────────────────────────────────┤
│                                  │
│ PRIVATE:                         │
│  ✓ Owner only                    │
│  ✗ Other students                │
│  ✗ Alumni                        │
│  ✗ Admins                        │
│                                  │
│ ALUMNI_ONLY:                     │
│  ✓ Owner                         │
│  ✓ Other students                │
│  ✓ Alumni                        │
│  ✗ Admins (viewing)              │
│  ✓ Admins (management)           │
│                                  │
│ PUBLIC:                          │
│  ✓ Everyone                      │
│  ✓ Students                      │
│  ✓ Alumni                        │
│  ✓ Admins                        │
│  ✓ Visitors (if allowed)         │
└──────────────────────────────────┘
```

### Event Management Flow
```
┌──────────────┐
│    Admin     │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ Create Event │
├──────────────┤
│ • Title (EN) │
│ • Title (BN) │
│ • Date/Time  │
│ • Location   │
│ • Image      │
│ • Type       │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  Save Event  │
└──────┬───────┘
       │
       ▼
┌──────────────────┐
│ Public Calendar  │◄────┐
└──────┬───────────┘     │
       │                 │
       ▼                 │
┌──────────────┐         │
│   Members    │         │
│   See Event  │         │
└──────┬───────┘         │
       │                 │
       ▼                 │
┌──────────────┐         │
│  RSVP (if    │         │
│  enabled)    │         │
└──────┬───────┘         │
       │                 │
       ▼                 │
┌──────────────┐         │
│ Event Occurs │         │
└──────┬───────┘         │
       │                 │
       ▼                 │
┌──────────────┐         │
│  Upload      │         │
│  Photos/     │         │
│  Videos      │         │
└──────┬───────┘         │
       │                 │
       ▼                 │
┌──────────────┐         │
│   Admin      │         │
│  Approves    │         │
│   Media      │         │
└──────┬───────┘         │
       │                 │
       └─────────────────┘
```

### Messaging Flow (Real-time)
```
┌──────────────┐              ┌──────────────┐
│   User A     │              │   User B     │
└──────┬───────┘              └──────┬───────┘
       │                             │
       ▼                             ▼
┌──────────────┐              ┌──────────────┐
│   Browser    │              │   Browser    │
│  (Socket.io  │              │  (Socket.io  │
│   Client)    │              │   Client)    │
└──────┬───────┘              └──────┬───────┘
       │                             │
       │    WebSocket Connection     │
       └─────────┬───────────────────┘
                 │
                 ▼
        ┌────────────────┐
        │   Socket.io    │
        │    Server      │
        └────────┬────────┘
                 │
                 ├─────────────────┐
                 │                 │
                 ▼                 ▼
        ┌────────────┐    ┌────────────┐
        │ PostgreSQL │    │   Redis    │
        │  (History) │    │  (Online)  │
        └────────────┘    └────────────┘

Message Flow:
1. User A types message
2. Client sends via WebSocket
3. Server receives message
4. Server saves to PostgreSQL
5. Server broadcasts to User B
6. User B receives in real-time
7. Both users see message
```

## 📊 Database Schema Diagram

```
┌─────────────────┐
│      User       │
├─────────────────┤
│ id (PK)         │
│ email           │◄──────┐
│ role            │       │
│ password        │       │
└────────┬────────┘       │
         │                │
         │ 1:1            │
         ▼                │
┌─────────────────┐       │
│     Profile     │       │
├─────────────────┤       │
│ id (PK)         │       │
│ userId (FK)     │───────┘
│ firstName       │
│ lastName        │
│ phone           │
│ bio             │
│ studentId       │
│ major           │
│ company         │
│ position        │
└─────────────────┘

         │ 1:1
         ▼
┌─────────────────┐
│     Resume      │
├─────────────────┤
│ id (PK)         │
│ userId (FK)     │◄──────┐
│ fileUrl         │       │
│ visibility      │       │
└─────────────────┘       │
                          │
┌─────────────────┐       │
│     Message     │       │
├─────────────────┤       │
│ id (PK)         │       │
│ senderId (FK)   │───────┤
│ receiverId (FK) │───────┘
│ content         │
│ type            │
│ read            │
│ createdAt       │
└─────────────────┘

┌─────────────────┐
│      Event      │
├─────────────────┤
│ id (PK)         │
│ title           │
│ titleBengali    │
│ description     │
│ startDate       │
│ location        │
│ status          │
└────────┬────────┘
         │
         │ 1:N
         ▼
┌─────────────────┐       ┌─────────────────┐
│ EventReg        │       │     Media       │
├─────────────────┤       ├─────────────────┤
│ id (PK)         │       │ id (PK)         │
│ userId (FK)     │       │ eventId (FK)    │
│ eventId (FK)    │       │ uploaderId (FK) │
│ attended        │       │ url             │
└─────────────────┘       │ type            │
                          │ approved        │
                          └─────────────────┘

┌─────────────────┐
│   JobPosting    │
├─────────────────┤
│ id (PK)         │
│ posterId (FK)   │
│ title           │
│ company         │
│ description     │
│ active          │
└─────────────────┘

┌─────────────────┐
│     Payment     │
├─────────────────┤
│ id (PK)         │
│ userId (FK)     │
│ amount          │
│ status          │
│ stripePaymentId │
└─────────────────┘
```

## 🔐 Security Layers

```
┌──────────────────────────────────────────┐
│          Request from Client             │
└───────────────┬──────────────────────────┘
                │
                ▼
┌──────────────────────────────────────────┐
│     Layer 1: HTTPS/TLS Encryption        │
│     • All traffic encrypted              │
└───────────────┬──────────────────────────┘
                │
                ▼
┌──────────────────────────────────────────┐
│     Layer 2: Rate Limiting               │
│     • Prevent abuse                      │
│     • DDoS protection                    │
└───────────────┬──────────────────────────┘
                │
                ▼
┌──────────────────────────────────────────┐
│     Layer 3: Authentication              │
│     • NextAuth.js JWT                    │
│     • Session validation                 │
└───────────────┬──────────────────────────┘
                │
                ▼
┌──────────────────────────────────────────┐
│     Layer 4: Authorization (RBAC)        │
│     • Role checking                      │
│     • Permission validation              │
└───────────────┬──────────────────────────┘
                │
                ▼
┌──────────────────────────────────────────┐
│     Layer 5: Input Validation            │
│     • Zod schemas                        │
│     • Type checking                      │
│     • Sanitization                       │
└───────────────┬──────────────────────────┘
                │
                ▼
┌──────────────────────────────────────────┐
│     Layer 6: Business Logic              │
│     • Additional checks                  │
│     • Privacy rules                      │
└───────────────┬──────────────────────────┘
                │
                ▼
┌──────────────────────────────────────────┐
│     Layer 7: Database Access             │
│     • Prisma ORM                         │
│     • Parameterized queries              │
│     • SQL injection prevention           │
└───────────────┬──────────────────────────┘
                │
                ▼
┌──────────────────────────────────────────┐
│          Response to Client              │
└──────────────────────────────────────────┘
```

## 🚀 Deployment Architecture

```
┌────────────────────────────────────────────────┐
│               GitHub Repository                │
└───────────────┬────────────────────────────────┘
                │
                │ Push Code
                ▼
┌────────────────────────────────────────────────┐
│             Vercel Platform                    │
├────────────────────────────────────────────────┤
│                                                │
│  ┌──────────────────────────────────────────┐ │
│  │        Build & Deploy Pipeline           │ │
│  │  1. Install dependencies                 │ │
│  │  2. Run TypeScript check                 │ │
│  │  3. Build Next.js app                    │ │
│  │  4. Deploy to edge network               │ │
│  └──────────────────────────────────────────┘ │
│                                                │
│  ┌──────────────────────────────────────────┐ │
│  │         Edge Network (CDN)               │ │
│  │  • Static assets cached globally         │ │
│  │  • Fast page loads worldwide             │ │
│  └──────────────────────────────────────────┘ │
│                                                │
│  ┌──────────────────────────────────────────┐ │
│  │      Serverless Functions                │ │
│  │  • API routes                            │ │
│  │  • Server-side rendering                 │ │
│  │  • Auto-scaling                          │ │
│  └──────────────────────────────────────────┘ │
│                                                │
└────────────┬───────────────────────────────────┘
             │
             │ Connect to
             │
   ┌─────────┴──────────┬─────────────┐
   │                    │             │
   ▼                    ▼             ▼
┌──────────┐     ┌──────────┐  ┌──────────┐
│   Neon   │     │  Stripe  │  │  OpenAI  │
│PostgreSQL│     │ Payments │  │ Chatbot  │
└──────────┘     └──────────┘  └──────────┘

             ┌──────────┐
             │   AWS    │
             │    S3    │
             │  Storage │
             └──────────┘
```

---

This architecture provides:
- ✅ Scalability
- ✅ Security
- ✅ Performance
- ✅ Maintainability
- ✅ Real-time capabilities
- ✅ Role-based access
- ✅ Cultural authenticity

Built with ❤️ for BSO UTA 🇧🇩
