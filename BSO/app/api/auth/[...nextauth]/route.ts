import { compare } from 'bcryptjs'
import NextAuth, { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'

// Demo users - replace with real database later
const DEMO_USERS = {
  students: [
    {
      id: '1',
      email: 'student@uta.edu',
      password: '$2b$10$AS1SGBM4BDn.xVTsHyVgi.GNjrRrGYotuFc/1yL8elzMEcDxv7SVK', // password123
      name: 'Ahmed Hassan',
      role: 'STUDENT',
    },
  ],
  alumni: [
    {
      id: '2',
      email: 'alumni@example.com',
      password: '$2b$10$AS1SGBM4BDn.xVTsHyVgi.GNjrRrGYotuFc/1yL8elzMEcDxv7SVK', // password123
      name: 'Fatima Khan',
      role: 'ALUMNI',
    },
  ],
  admins: [
    {
      id: '3',
      email: 'admin@bso.uta.edu',
      password: '$2b$10$AS1SGBM4BDn.xVTsHyVgi.GNjrRrGYotuFc/1yL8elzMEcDxv7SVK', // password123
      name: 'Admin User',
      role: 'ADMIN',
    },
  ],
}

export const authOptions: NextAuthOptions = {
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  pages: {
    signIn: '/auth/login',
    error: '/auth/error',
  },
  providers: [
    // STUDENT LOGIN
    CredentialsProvider({
      id: 'student-login',
      name: 'Student Login',
      credentials: {
        email: { label: 'Email', type: 'email', placeholder: 'student@uta.edu' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials: any) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Email and password required')
        }

        const user = DEMO_USERS.students.find((u) => u.email === credentials.email)

        if (!user) {
          throw new Error('Invalid email or password')
        }

        const isPasswordValid = await compare(credentials.password, user.password)

        if (!isPasswordValid) {
          throw new Error('Invalid email or password')
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        } as any
      },
    }),

    // ALUMNI LOGIN
    CredentialsProvider({
      id: 'alumni-login',
      name: 'Alumni Login',
      credentials: {
        email: { label: 'Email', type: 'email', placeholder: 'alumni@example.com' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials: any) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Email and password required')
        }

        const user = DEMO_USERS.alumni.find((u) => u.email === credentials.email)

        if (!user) {
          throw new Error('Invalid email or password')
        }

        const isPasswordValid = await compare(credentials.password, user.password)

        if (!isPasswordValid) {
          throw new Error('Invalid email or password')
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        } as any
      },
    }),

    // ADMIN LOGIN
    CredentialsProvider({
      id: 'admin-login',
      name: 'Admin Login',
      credentials: {
        email: { label: 'Email', type: 'email', placeholder: 'admin@bso.uta.edu' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials: any) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Email and password required')
        }

        console.log('[Admin Login] Attempting login for:', credentials.email)
        const user = DEMO_USERS.admins.find((u) => u.email === credentials.email)

        if (!user) {
          console.log('[Admin Login] User not found:', credentials.email)
          throw new Error('Invalid email or password')
        }

        console.log('[Admin Login] User found, checking password...')
        const isPasswordValid = await compare(credentials.password, user.password)
        console.log('[Admin Login] Password valid:', isPasswordValid)

        if (!isPasswordValid) {
          throw new Error('Invalid email or password')
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        } as any
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }: any) {
      if (user) {
        token.id = user.id
        token.role = user.role
      }
      return token
    },
    async session({ session, token }: any) {
      if (session.user) {
        session.user.id = token.id as string
        session.user.role = token.role as string
      }
      return session
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }
