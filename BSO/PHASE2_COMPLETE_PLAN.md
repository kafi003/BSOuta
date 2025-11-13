# 🚀 COMPLETE PHASE 2 IMPLEMENTATION - BOTH ADMIN & FEATURES

## 📋 MASTER PLAN - BUILD EVERYTHING

**Estimated Time: 3-4 hours for complete system**

---

## 🎯 WHAT WE'LL BUILD

### **PART A: Professional Admin Dashboard** (Admin-Only Interface)
```
✅ Dashboard Overview (metrics, charts, activity)
✅ User Management (table, search, bulk actions)
✅ Events Management (CRUD, view RSVPs)
✅ Revenue Dashboard (transactions, Stripe)
✅ Audit Logs (security, activity tracking)
✅ System Settings
```

### **PART B: Student Features** (Student Dashboard)
```
✅ Events List (pull from database)
✅ RSVP to Events (save to database)
✅ View My RSVPs
✅ Event Details Modal
✅ Cancel RSVP
```

### **PART C: Alumni Features** (Alumni Dashboard)
```
✅ Job Listings (pull from database)
✅ Post New Job (form, save to database)
✅ Edit/Delete My Jobs
✅ Job Details Modal
✅ View My Jobs
```

---

## 🏗️ IMPLEMENTATION ORDER

### **STAGE 1: DATABASE MIGRATIONS** (30 min)
Update Prisma schema to add new tables and fields:
```
├─ Add fields to Event table
├─ Create RSVP model
├─ Create Job model
├─ Create AuditLog model
└─ Run migration
```

### **STAGE 2: API ROUTES** (1 hour)
Create backend endpoints:
```
/api/events/list           (GET - students see events)
/api/events/create         (POST - admin create)
/api/events/[id]/rsvp      (POST - student RSVP)
/api/events/[id]/cancel    (POST - student cancel RSVP)
/api/jobs/list             (GET - alumni see jobs)
/api/jobs/create           (POST - alumni post job)
/api/jobs/[id]/delete      (DELETE - alumni delete)
/api/admin/users           (GET - admin see users)
/api/admin/analytics       (GET - admin metrics)
/api/admin/audit-logs      (GET - admin logs)
```

### **STAGE 3: Admin Dashboard** (1.5 hours)
Professional admin interface:
```
✅ Dashboard Overview Page
✅ User Management Page
✅ Events Management Page
✅ Revenue Dashboard Page
✅ Audit Logs Page
✅ Settings Page
```

### **STAGE 4: Student Features** (45 min)
Update student dashboard:
```
✅ Fetch real events from /api/events/list
✅ Display events in a table or grid
✅ Add RSVP button
✅ Show RSVP status
✅ Modal for event details
```

### **STAGE 5: Alumni Features** (45 min)
Update alumni dashboard:
```
✅ Fetch jobs from /api/jobs/list
✅ Display jobs in a table
✅ Add "Post Job" button
✅ Job form modal
✅ Edit/delete functionality
```

---

## 📊 DETAILED DATABASE SCHEMA

### **Current Tables** (Already exist)
```prisma
User (id, email, password, name, role, createdAt)
```

### **New Tables to Add**

```prisma
model Event {
  id          String   @id @default(cuid())
  title       String
  description String
  date        DateTime
  location    String
  capacity    Int
  category    String   // "Cultural", "Academic", "Social"
  createdBy   String   // Admin ID
  status      String   // "Upcoming", "Ongoing", "Completed"
  imageUrl    String?
  rsvps       RSVP[]
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model RSVP {
  id        String   @id @default(cuid())
  eventId   String
  event     Event    @relation(fields: [eventId], references: [id], onDelete: Cascade)
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  status    String   // "Going", "Interested", "Cancelled"
  createdAt DateTime @default(now())
  
  @@unique([eventId, userId])
}

model Job {
  id          String   @id @default(cuid())
  title       String
  company     String
  description String
  location    String
  salary      String?  // e.g., "$150K-$180K"
  postedBy    String   // Alumni ID
  user        User     @relation(fields: [postedBy], references: [id], onDelete: Cascade)
  status      String   // "Open", "Closed"
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model AuditLog {
  id        String   @id @default(cuid())
  adminId   String
  action    String   // "User.create", "Event.delete", "Job.post"
  resource  String   // "User", "Event", "Job"
  resourceId String
  changes   Json?    // What changed
  ipAddress String?
  timestamp DateTime @default(now())
}
```

---

## 🔌 API ROUTES IMPLEMENTATION

### **Events API** (`/api/events/...`)

```typescript
// GET /api/events/list
// Returns: All upcoming events
export async function GET() {
  const events = await prisma.event.findMany({
    where: { status: 'Upcoming' },
    include: { _count: { select: { rsvps: true } } },
    orderBy: { date: 'asc' }
  });
  return Response.json(events);
}

// POST /api/events/[id]/rsvp
// Admin creates event
export async function POST(req) {
  const { title, description, date, location, capacity } = await req.json();
  const event = await prisma.event.create({
    data: { title, description, date, location, capacity, createdBy: adminId }
  });
  return Response.json(event);
}

// POST /api/events/[id]/rsvp
// Student RSVPs
export async function POST(req) {
  const { eventId } = req.params;
  const rsvp = await prisma.rsvp.create({
    data: { eventId, userId: sessionUserId }
  });
  return Response.json(rsvp);
}

// DELETE /api/events/[id]/rsvp
// Student cancels RSVP
export async function DELETE(req) {
  const { eventId } = req.params;
  await prisma.rsvp.deleteMany({
    where: { eventId, userId: sessionUserId }
  });
  return Response.json({ success: true });
}
```

### **Jobs API** (`/api/jobs/...`)

```typescript
// GET /api/jobs/list
// Returns: All open jobs
export async function GET() {
  const jobs = await prisma.job.findMany({
    where: { status: 'Open' },
    include: { user: { select: { name: true } } },
    orderBy: { createdAt: 'desc' }
  });
  return Response.json(jobs);
}

// POST /api/jobs/create
// Alumni posts job
export async function POST(req) {
  const { title, company, description, location, salary } = await req.json();
  const job = await prisma.job.create({
    data: { title, company, description, location, salary, postedBy: alumniUserId }
  });
  return Response.json(job);
}

// DELETE /api/jobs/[id]
// Alumni deletes job
export async function DELETE(req) {
  const { id } = req.params;
  await prisma.job.delete({ where: { id } });
  return Response.json({ success: true });
}
```

### **Admin API** (`/api/admin/...`)

```typescript
// GET /api/admin/analytics
// Admin metrics
export async function GET() {
  const totalUsers = await prisma.user.count();
  const totalEvents = await prisma.event.count();
  const totalRevenue = 4200; // From Stripe
  return Response.json({
    totalUsers,
    totalEvents,
    totalRevenue,
    uptime: '98%'
  });
}

// GET /api/admin/audit-logs
// Admin audit trail
export async function GET() {
  const logs = await prisma.auditLog.findMany({
    orderBy: { timestamp: 'desc' },
    take: 100
  });
  return Response.json(logs);
}
```

---

## 🎨 COMPONENT STRUCTURE

### **Admin Components** (`components/admin/...`)

```
components/admin/
├─ AdminLayout.tsx (sidebar + header)
├─ DashboardOverview.tsx (metrics + charts)
├─ UserManagementTable.tsx (user table)
├─ EventsManagementTable.tsx (events table)
├─ RevenueChart.tsx (revenue metrics)
├─ AuditLogTable.tsx (audit logs)
└─ AdminSettings.tsx (settings)
```

### **Student Components** (`components/student/...`)

```
components/student/
├─ EventsList.tsx (all events)
├─ EventCard.tsx (single event)
├─ RSVPButton.tsx (RSVP button)
├─ MyRSVPs.tsx (my RSVPs)
└─ EventDetailsModal.tsx
```

### **Alumni Components** (`components/alumni/...`)

```
components/alumni/
├─ JobsList.tsx (all jobs)
├─ JobCard.tsx (single job)
├─ PostJobForm.tsx (job form)
├─ MyJobs.tsx (my posted jobs)
└─ JobDetailsModal.tsx
```

---

## 📱 PAGE STRUCTURE

### **Admin Routes** (New)
```
/dashboard/admin                    → Overview
/dashboard/admin/users              → User Management
/dashboard/admin/events             → Events Management
/dashboard/admin/revenue            → Revenue Dashboard
/dashboard/admin/audit-logs         → Audit Logs
/dashboard/admin/settings           → Settings
```

### **Student Routes** (Updated)
```
/dashboard/student                  → Events + RSVP
```

### **Alumni Routes** (Updated)
```
/dashboard/alumni                   → Jobs + Post New
```

---

## 🛠️ STEP-BY-STEP EXECUTION

### **STEP 1: Update Database Schema** (15 min)
1. Add Event, RSVP, Job, AuditLog models to Prisma schema
2. Run: `npx prisma migrate dev --name add-features`
3. Verify tables created

### **STEP 2: Create API Routes** (45 min)
1. `/api/events/list` - GET events
2. `/api/events/create` - POST event (admin)
3. `/api/events/[id]/rsvp` - POST/DELETE RSVP
4. `/api/jobs/list` - GET jobs
5. `/api/jobs/create` - POST job (alumni)
6. `/api/jobs/[id]` - DELETE job
7. `/api/admin/analytics` - GET metrics
8. `/api/admin/audit-logs` - GET logs

### **STEP 3: Create Admin Dashboard** (1.5 hours)
1. Create `/app/(dashboard)/admin-pro/layout.tsx` (admin layout)
2. Create `/app/(dashboard)/admin-pro/page.tsx` (overview)
3. Create `/app/(dashboard)/admin-pro/users/page.tsx` (user management)
4. Create `/app/(dashboard)/admin-pro/events/page.tsx` (events)
5. Create `/app/(dashboard)/admin-pro/revenue/page.tsx` (revenue)
6. Create `/app/(dashboard)/admin-pro/audit-logs/page.tsx` (logs)
7. Add components for tables, charts, forms
8. Add Tailwind styling (professional)

### **STEP 4: Update Student Dashboard** (45 min)
1. Fetch events from `/api/events/list`
2. Display in grid/table
3. Add RSVP button connected to `/api/events/[id]/rsvp`
4. Show RSVP status
5. Add modal for event details

### **STEP 5: Update Alumni Dashboard** (45 min)
1. Fetch jobs from `/api/jobs/list`
2. Display in table
3. Add "Post Job" button
4. Add form modal for posting
5. Show my posted jobs
6. Add edit/delete functionality

---

## 💻 CODE SNIPPETS TO GET YOU STARTED

### **Update Prisma Schema**
```prisma
// Add to prisma/schema.prisma

model Event {
  id          String   @id @default(cuid())
  title       String
  description String
  date        DateTime
  location    String
  capacity    Int
  category    String   @default("General")
  createdBy   String
  status      String   @default("Upcoming")
  imageUrl    String?
  rsvps       RSVP[]
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model RSVP {
  id        String   @id @default(cuid())
  eventId   String
  event     Event    @relation(fields: [eventId], references: [id], onDelete: Cascade)
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  status    String   @default("Going")
  createdAt DateTime @default(now())
  @@unique([eventId, userId])
}

model Job {
  id          String   @id @default(cuid())
  title       String
  company     String
  description String
  location    String
  salary      String?
  postedBy    String
  user        User     @relation(fields: [postedBy], references: [id], onDelete: Cascade)
  status      String   @default("Open")
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model AuditLog {
  id        String   @id @default(cuid())
  adminId   String
  action    String
  resource  String
  resourceId String
  changes   Json?
  ipAddress String?
  timestamp DateTime @default(now())
}
```

### **Create Events API Route**
```typescript
// app/api/events/list/route.ts
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const events = await prisma.event.findMany({
      where: { status: 'Upcoming' },
      include: {
        _count: { select: { rsvps: true } }
      },
      orderBy: { date: 'asc' }
    });
    return Response.json(events);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
```

---

## 🎯 SUCCESS CRITERIA

### **Admin Dashboard** ✅
- [x] Professional layout with sidebar
- [x] Dashboard metrics showing real data
- [x] User management table with search
- [x] Events table with CRUD
- [x] Revenue tracking
- [x] Audit logs

### **Student Features** ✅
- [x] Events list from database
- [x] RSVP functionality
- [x] View RSVPs
- [x] Cancel RSVP

### **Alumni Features** ✅
- [x] Job listings from database
- [x] Post new jobs
- [x] Edit/delete jobs
- [x] View salary ranges

---

## 🚀 READY TO START?

**This is going to be AMAZING for your portfolio!** 🌟

Ready to build?

**What would you like me to do:**

1. **Start with database schema** (I update Prisma)
2. **Create all API routes** (I build backend)
3. **Build Admin Dashboard** (I create professional interface)
4. **Update Student/Alumni** (I add features)
5. **Do it all at once** ⭐

**Choose and we'll go!** 🚀
