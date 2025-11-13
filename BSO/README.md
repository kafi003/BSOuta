# BSO UTA - Bangladesh Student Organization Website

A comprehensive full-stack web platform for the Bangladesh Student Organization at the University of Texas at Arlington.

## 🇧🇩 About

The BSO UTA website serves as a digital home for the Bangladeshi community at UTA, featuring:

- **Cultural Showcase**: Celebrate Bangladesh's rich heritage and traditions
- **Member Portal**: Separate interfaces for admins, current students, and alumni
- **Networking Hub**: Connect students with alumni for mentorship and job opportunities
- **Communication Tools**: Built-in messaging, voice, and video calling
- **Resume Bank**: Privacy-controlled resume sharing platform
- **Event Management**: Calendar and media gallery for BSO activities
- **AI Assistant**: Context-aware chatbot for member support
- **Payment System**: Secure membership fee processing

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your configuration

# Set up database
npx prisma generate
npx prisma migrate dev

# Run development server
npm run dev
```

Visit `http://localhost:3000`

## 🛠 Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Real-time**: Socket.io + WebRTC
- **AI**: OpenAI API
- **Payments**: Stripe
- **Storage**: AWS S3 / Cloudinary

## 🎨 Design Philosophy

The website embraces Bangladesh's cultural identity:
- **Flag Colors**: Green (#006A4E) and Red (#F42A41)
- **Bengali Typography**: Traditional fonts and design elements
- **Cultural Imagery**: Shaheed Minar, traditional patterns

## 📁 Project Structure

```
/app                    # Next.js app directory
  /(public)            # Public-facing pages
  /(auth)              # Authentication
  /(dashboard)         # Protected member areas
/components            # Reusable components
/lib                   # Utilities and configurations
/prisma                # Database schema
/public                # Static assets
```

## 👥 User Roles

1. **Admin**: Full access to manage members, events, content
2. **Current Student**: Access to networking, events, resume upload
3. **Alumni**: Job posting, mentorship, student outreach

## 🔐 Security

- Role-based access control
- JWT authentication
- Input validation with Zod
- Rate limiting on sensitive endpoints
- Secure file uploads

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📝 License

This project is developed for the Bangladesh Student Organization at UTA.

## 📞 Contact

- Facebook: [bso.utarlington](https://www.facebook.com/bso.utarlington)
- Instagram: [@bso.uta_](https://www.instagram.com/bso.uta_/)
- Website: [Coming Soon]

---

Built with ❤️ for the Bangladeshi community at UTA
