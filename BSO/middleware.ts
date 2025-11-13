import { getToken } from 'next-auth/jwt'
import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request })
  const isAuth = !!token
  const isAuthPage = request.nextUrl.pathname.startsWith('/auth')
  const isDashboard = request.nextUrl.pathname.startsWith('/dashboard')
  const isAdminLogin = request.nextUrl.pathname === '/admin/login'
  const isAdmin = request.nextUrl.pathname.startsWith('/admin')

  // Allow access to admin login page without authentication (check BEFORE other admin checks)
  if (isAdminLogin) {
    return NextResponse.next()
  }

  // Redirect authenticated users away from auth pages
  if (isAuthPage && isAuth) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  // Redirect unauthenticated users to login
  if ((isDashboard || isAdmin) && !isAuth) {
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }

  // ====================================
  // 🔐 ROLE-BASED ACCESS CONTROL (RBAC)
  // ====================================
  
  if (token) {
    const path = request.nextUrl.pathname
    const role = token.role as string

    // ADMIN ROUTES - Only admins can access
    if (path.startsWith('/admin')) {
      if (role !== 'ADMIN') {
        // Log unauthorized access attempt (security)
        console.warn(`[SECURITY] Unauthorized admin access attempt by ${role} at ${path}`)
        return NextResponse.json(
          { message: 'Access Denied: Admin routes require ADMIN role' },
          { status: 403 }
        )
      }
    }

    // STUDENT ROUTES - Only students can access
    if (path.startsWith('/dashboard/student')) {
      if (role !== 'STUDENT') {
        console.warn(`[SECURITY] Unauthorized student access attempt by ${role} at ${path}`)
        return NextResponse.json(
          { message: 'Access Denied: Student portal is for STUDENT role only' },
          { status: 403 }
        )
      }
    }

    // ALUMNI ROUTES - Only alumni can access
    if (path.startsWith('/dashboard/alumni')) {
      if (role !== 'ALUMNI') {
        console.warn(`[SECURITY] Unauthorized alumni access attempt by ${role} at ${path}`)
        return NextResponse.json(
          { message: 'Access Denied: Alumni portal is for ALUMNI role only' },
          { status: 403 }
        )
      }
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/auth/:path*', '/admin/:path*'],
}
