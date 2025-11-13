# BSO UTA Website - Project Documentation

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- PostgreSQL database (local or remote)
- Git

### Initial Setup

1. **Install Dependencies**
```bash
npm install
```

2. **Set Up Environment Variables**
```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:
- Database URL (PostgreSQL)
- NextAuth secret and URL
- Google OAuth credentials (from Google Cloud Console)
- Stripe keys (from Stripe Dashboard)
- OpenAI API key
- File storage credentials (AWS S3 or UploadThing)

3. **Set Up Database**
```bash
# Generate Prisma Client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init

# (Optional) Seed database with initial data
npm run db:seed
```

4. **Run Development Server**
```bash
npm run dev
```

Visit `http://localhost:3000`

## 📁 Project Structure

```
BSO/
├── app/                          # Next.js App Router
│   ├── (public)/                # Public pages (no auth required)
│   │   ├── page.tsx             # Homepage
│   │   ├── about/               # About BSO
│   │   ├── events/              # Events calendar
│   │   ├── gallery/             # Photo/video gallery
│   │   └── contact/             # Contact form
│   ├── (auth)/                  # Authentication pages
│   │   ├── login/
│   │   ├── register/
│   │   └── error/
│   ├── (dashboard)/             # Protected member areas
│   │   ├── admin/               # Admin panel
│   │   │   ├── users/          # User management
│   │   │   ├── events/         # Event CRUD
│   │   │   ├── media/          # Media approval
│   │   │   └── payments/       # Payment tracking
│   │   ├── student/             # Current student portal
│   │   │   ├── profile/
│   │   │   ├── messages/
│   │   │   ├── resume/
│   │   │   └── network/
│   │   └── alumni/              # Alumni portal
│   │       ├── profile/
│   │       ├── jobs/           # Job postings
│   │       ├── messages/
│   │       └── network/
│   ├── api/                     # API routes
│   │   ├── auth/               # NextAuth
│   │   ├── trpc/               # tRPC router
│   │   ├── socket/             # Socket.io
│   │   ├── webhooks/           # Stripe webhooks
│   │   └── uploadthing/        # File uploads
│   ├── layout.tsx              # Root layout
│   └── globals.css             # Global styles
├── components/
│   ├── ui/                     # Shadcn UI components
│   ├── features/               # Feature-specific components
│   │   ├── auth/
│   │   ├── events/
│   │   ├── messaging/
│   │   ├── resume/
│   │   └── chatbot/
│   └── providers.tsx           # Client providers
├── lib/
│   ├── prisma.ts               # Prisma client
│   ├── auth.ts                 # Auth utilities
│   ├── socket.ts               # Socket.io setup
│   ├── openai.ts               # OpenAI client
│   ├── stripe.ts               # Stripe client
│   └── utils.ts                # Utility functions
├── prisma/
│   ├── schema.prisma           # Database schema
│   ├── seed.ts                 # Seed script
│   └── migrations/             # Migration files
├── public/
│   ├── images/                 # Static images
│   └── fonts/                  # Bengali fonts
└── types/
    └── next-auth.d.ts          # NextAuth type extensions
```

## 🔑 Key Features Implementation

### 1. Authentication System
- **NextAuth.js** with Google OAuth and credentials
- Role-based access control (Admin, Student, Alumni)
- Protected routes with middleware
- Session management with JWT

### 2. User Profiles
- **Three role types**: Admin, Current Student, Alumni
- Customizable profiles with privacy controls
- Academic information for students
- Professional information for alumni

### 3. Resume Bank
- Upload/download resumes
- Privacy controls:
  - **PRIVATE**: Only the user
  - **ALUMNI_ONLY**: Students + Alumni
  - **PUBLIC**: Everyone
- File storage with AWS S3 or UploadThing

### 4. Communication Hub
- **Text Messaging**: Real-time with Socket.io
- **Voice/Video Calls**: WebRTC integration
- Message persistence in database
- Online presence tracking

### 5. Events Management
- Admin creates/edits events
- Public events calendar
- RSVP system
- Photo/video gallery per event
- Bengali and English titles/descriptions

### 6. Job Postings
- Alumni post job opportunities
- Students can browse and apply
- Email notifications
- Expiration dates

### 7. Payment System
- Stripe integration for membership fees
- Admin configurable fee amounts
- Payment history tracking
- Webhook handling for async updates

### 8. AI Chatbot
- OpenAI Assistant API
- Context: BSO info, UTA resources, immigration help
- Per-user conversation history
- Rate limiting

### 9. Media Gallery
- Upload photos/videos from events
- Admin moderation/approval
- Organized by event
- Responsive image optimization

## 🎨 Design System

### Bangladesh Theme
- **Primary Green**: `#006A4E`
- **Primary Red**: `#F42A41`
- Bengali-inspired typography
- Cultural imagery (Shaheed Minar, traditional patterns)

### Typography
- **English**: Inter (sans-serif)
- **Bengali**: Baloo Da 2 (variable font)

### Components
- Built with **Shadcn UI** and **Radix UI**
- Fully accessible (WCAG 2.1 AA)
- Dark mode support
- Responsive design

## 🔒 Security Best Practices

1. **Authentication**
   - JWT tokens with secure secrets
   - Password hashing with bcryptjs
   - OAuth with Google

2. **Authorization**
   - Role-based access control
   - Protected API routes
   - Middleware for route protection

3. **Input Validation**
   - Zod schemas for all forms
   - Server-side validation
   - Sanitize user input

4. **File Uploads**
   - File type validation
   - Size limits
   - Virus scanning (recommended)

5. **Rate Limiting**
   - API endpoint rate limits
   - Per-user AI chatbot limits

## 🧪 Testing

```bash
# Run type checking
npm run type-check

# Run linting
npm run lint
```

## 🚢 Deployment

### Recommended: Vercel
1. Push code to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy

### Database
- **Production**: Neon, Supabase, or Railway (PostgreSQL)
- Run migrations: `npx prisma migrate deploy`

### Environment Variables
Ensure all production environment variables are set:
- `DATABASE_URL`
- `NEXTAUTH_URL`
- `NEXTAUTH_SECRET`
- `GOOGLE_CLIENT_ID` & `GOOGLE_CLIENT_SECRET`
- `STRIPE_SECRET_KEY` & `STRIPE_WEBHOOK_SECRET`
- `OPENAI_API_KEY`
- Storage credentials

## 📚 Additional Resources

### External Services Setup

1. **Google OAuth**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project
   - Enable Google+ API
   - Create OAuth 2.0 credentials
   - Add authorized redirect URIs: `http://localhost:3000/api/auth/callback/google`

2. **Stripe**
   - Create account at [Stripe](https://stripe.com/)
   - Get API keys from Dashboard
   - Set up webhook endpoint: `/api/webhooks/stripe`
   - Add webhook events: `checkout.session.completed`, `payment_intent.succeeded`

3. **OpenAI**
   - Create account at [OpenAI](https://platform.openai.com/)
   - Generate API key
   - Create Assistant with BSO context

4. **UploadThing** (for file uploads)
   - Create account at [UploadThing](https://uploadthing.com/)
   - Get app ID and secret
   - Configure file size limits and allowed types

## 🤝 Contributing

### Code Style
- Use TypeScript for all files
- Follow ESLint rules
- Use Prettier for formatting
- Write descriptive commit messages

### Git Workflow
1. Create feature branch: `git checkout -b feature/feature-name`
2. Make changes and commit
3. Push and create Pull Request
4. Request review from team

## 📧 Support

For questions or issues:
- Email: bso@uta.edu
- Facebook: [bso.utarlington](https://www.facebook.com/bso.utarlington)
- Instagram: [@bso.uta_](https://www.instagram.com/bso.uta_/)

---

Built with ❤️ for the Bangladeshi community at UTA
