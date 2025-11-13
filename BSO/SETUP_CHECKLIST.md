# BSO UTA Website - Setup Checklist

## ✅ Initial Setup (Required)

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
- [ ] Copy `.env.example` to `.env.local`
- [ ] Set `DATABASE_URL` (PostgreSQL connection string)
- [ ] Generate and set `NEXTAUTH_SECRET` (run: `openssl rand -base64 32`)
- [ ] Set `NEXTAUTH_URL` to `http://localhost:3000`

### 3. Set Up Database
```bash
npx prisma generate
npx prisma migrate dev --name init
```

### 4. Test the Application
```bash
npm run dev
```
Visit `http://localhost:3000` - you should see the homepage!

---

## 🔧 Optional External Services

### Google OAuth (for authentication)
- [ ] Go to [Google Cloud Console](https://console.cloud.google.com/)
- [ ] Create a new project or select existing
- [ ] Enable Google+ API
- [ ] Create OAuth 2.0 credentials
- [ ] Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
- [ ] Copy `Client ID` and `Client Secret` to `.env.local`

### Stripe (for payments)
- [ ] Create account at [Stripe](https://stripe.com/)
- [ ] Get test API keys from Dashboard
- [ ] Add `STRIPE_SECRET_KEY` and `STRIPE_PUBLISHABLE_KEY` to `.env.local`
- [ ] Set up webhook endpoint: `/api/webhooks/stripe`
- [ ] Add webhook events: `checkout.session.completed`, `payment_intent.succeeded`
- [ ] Copy webhook secret to `.env.local`

### OpenAI (for AI chatbot)
- [ ] Create account at [OpenAI](https://platform.openai.com/)
- [ ] Generate API key
- [ ] Add `OPENAI_API_KEY` to `.env.local`
- [ ] (Optional) Create an Assistant with BSO context

### File Storage (choose one)

#### Option A: AWS S3
- [ ] Create AWS account
- [ ] Create S3 bucket for media storage
- [ ] Create IAM user with S3 access
- [ ] Add credentials to `.env.local`:
  - `AWS_ACCESS_KEY_ID`
  - `AWS_SECRET_ACCESS_KEY`
  - `AWS_REGION`
  - `AWS_S3_BUCKET`

#### Option B: UploadThing (easier)
- [ ] Create account at [UploadThing](https://uploadthing.com/)
- [ ] Create a new app
- [ ] Copy App ID and Secret to `.env.local`:
  - `UPLOADTHING_SECRET`
  - `UPLOADTHING_APP_ID`

---

## 📊 Database Setup

### Local PostgreSQL
```bash
# macOS (with Homebrew)
brew install postgresql
brew services start postgresql
createdb bso_uta

# Linux
sudo apt install postgresql
sudo systemctl start postgresql
sudo -u postgres createdb bso_uta
```

### Cloud PostgreSQL (Recommended for production)

#### Option A: Neon (serverless)
- [ ] Sign up at [Neon](https://neon.tech/)
- [ ] Create new project
- [ ] Copy connection string to `.env.local`

#### Option B: Supabase
- [ ] Sign up at [Supabase](https://supabase.com/)
- [ ] Create new project
- [ ] Get connection string from Settings → Database
- [ ] Copy to `.env.local`

#### Option C: Railway
- [ ] Sign up at [Railway](https://railway.app/)
- [ ] Create PostgreSQL service
- [ ] Copy connection string to `.env.local`

---

## 🎨 Design Assets

### Fonts
- [ ] Download Baloo Da 2 font from Google Fonts
- [ ] Place in `/public/fonts/BalooDa2-VariableFont_wght.ttf`

### Images
Create or source these images:
- [ ] Bangladesh flag (for branding)
- [ ] Shaheed Minar (cultural icon)
- [ ] Traditional patterns (backgrounds)
- [ ] UTA campus photos
- [ ] BSO event photos

Place in `/public/images/`

### Logo
- [ ] Design BSO logo incorporating green & red colors
- [ ] Save as `/public/logo.svg` and `/public/logo.png`

---

## 🧪 Testing Checklist

### After Setup
- [ ] Homepage loads correctly
- [ ] Dark mode toggle works
- [ ] All navigation links work
- [ ] Mobile responsive design works

### Authentication
- [ ] User can register with email/password
- [ ] User can login with email/password
- [ ] Google OAuth login works (if configured)
- [ ] Protected routes redirect to login
- [ ] User can logout

### Role-Based Access
- [ ] Create test users with each role (Admin, Student, Alumni)
- [ ] Admin can access admin panel
- [ ] Students cannot access admin panel
- [ ] Alumni cannot access student-only pages
- [ ] Each role sees appropriate dashboard

---

## 🚀 Deployment Checklist

### Pre-Deployment
- [ ] Set `NODE_ENV=production`
- [ ] Update `NEXTAUTH_URL` to production domain
- [ ] Test build locally: `npm run build`
- [ ] Fix all TypeScript errors: `npm run type-check`
- [ ] Fix all linting errors: `npm run lint`

### Vercel Deployment (Recommended)
- [ ] Push code to GitHub
- [ ] Import project in [Vercel](https://vercel.com/)
- [ ] Add all environment variables
- [ ] Deploy
- [ ] Run database migrations on production DB
- [ ] Test production site thoroughly

### Post-Deployment
- [ ] Update Google OAuth redirect URIs with production URL
- [ ] Update Stripe webhook endpoint with production URL
- [ ] Test payment flow in production
- [ ] Set up domain (optional): bsouta.org or similar
- [ ] Set up monitoring (Vercel Analytics, Sentry, etc.)

---

## 📝 Development Workflow

### Daily Development
```bash
# Start dev server
npm run dev

# Open Prisma Studio (view/edit database)
npx prisma studio

# Check types
npm run type-check

# Run linting
npm run lint
```

### Making Database Changes
```bash
# 1. Edit prisma/schema.prisma
# 2. Create migration
npx prisma migrate dev --name descriptive_name

# 3. Generate Prisma Client
npx prisma generate
```

### Adding New Dependencies
```bash
# Install package
npm install package-name

# For dev dependencies
npm install -D package-name
```

---

## 🎯 Feature Implementation Order

Suggested order to build features:

1. **Phase 1: Foundation** ✅
   - [x] Project setup
   - [x] Database schema
   - [x] Authentication system
   - [x] Basic UI components

2. **Phase 2: User Management**
   - [ ] User registration with role selection
   - [ ] Profile creation and editing
   - [ ] Admin user management

3. **Phase 3: Events**
   - [ ] Events calendar (public view)
   - [ ] Admin event CRUD
   - [ ] RSVP system
   - [ ] Media gallery per event

4. **Phase 4: Communication**
   - [ ] Text messaging
   - [ ] Socket.io integration
   - [ ] Voice/video calls (WebRTC)

5. **Phase 5: Resume Bank**
   - [ ] File upload (S3/UploadThing)
   - [ ] Privacy controls
   - [ ] Resume viewing/downloading

6. **Phase 6: Job Board**
   - [ ] Alumni job posting
   - [ ] Student job browsing
   - [ ] Email notifications

7. **Phase 7: Payments**
   - [ ] Stripe integration
   - [ ] Membership fee checkout
   - [ ] Payment history
   - [ ] Webhook handling

8. **Phase 8: AI Chatbot**
   - [ ] OpenAI integration
   - [ ] Conversation history
   - [ ] Rate limiting

9. **Phase 9: Polish**
   - [ ] SEO optimization
   - [ ] Performance optimization
   - [ ] Accessibility audit
   - [ ] Mobile testing
   - [ ] Documentation

---

## 📞 Getting Help

### Resources
- **Documentation**: See `DOCUMENTATION.md` for detailed guides
- **Quick Start**: See `QUICKSTART.md` for fast setup
- **AI Instructions**: See `.github/copilot-instructions.md` for AI context

### Support Channels
- GitHub Issues (for bugs/features)
- Team Slack/Discord (internal)
- Email: bso@uta.edu

---

## ✨ Pro Tips

1. **Use TypeScript**: Catch errors early with type checking
2. **Test with all roles**: Always test features as Admin, Student, and Alumni
3. **Use Prisma Studio**: Visual database browser is super helpful
4. **Check browser console**: Most frontend issues show here
5. **Use React DevTools**: Debug component state and props
6. **Read error messages**: They usually tell you exactly what's wrong
7. **Commit often**: Small, focused commits are easier to debug
8. **Ask for help**: Don't spend hours stuck on one issue

---

Last updated: November 1, 2025
Built with ❤️ for BSO UTA 🇧🇩
