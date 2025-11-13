/**
 * Role-Based Access Control (RBAC) Utilities
 * Ensures only authorized users can access routes and perform actions
 */

import { getServerSession } from 'next-auth/next'
import { redirect } from 'next/navigation'

/**
 * Get current session with type safety
 */
export async function getAuthSession() {
  const session = await getServerSession()
  return session
}

/**
 * Require admin role - use in Server Components or API routes
 * Redirects to home if not admin
 */
export async function requireAdmin() {
  const session = await getAuthSession()
  
  if (!session) {
    redirect('/auth/login')
  }

  if (session.user.role !== 'ADMIN') {
    console.warn(`[RBAC] Non-admin user attempted admin access: ${session.user.email}`)
    redirect('/')
  }

  return session
}

/**
 * Require student role
 */
export async function requireStudent() {
  const session = await getAuthSession()
  
  if (!session) {
    redirect('/auth/login')
  }

  if (session.user.role !== 'STUDENT') {
    console.warn(`[RBAC] Non-student user attempted student portal access: ${session.user.email}`)
    redirect('/')
  }

  return session
}

/**
 * Require alumni role
 */
export async function requireAlumni() {
  const session = await getAuthSession()
  
  if (!session) {
    redirect('/auth/login')
  }

  if (session.user.role !== 'ALUMNI') {
    console.warn(`[RBAC] Non-alumni user attempted alumni portal access: ${session.user.email}`)
    redirect('/')
  }

  return session
}

/**
 * Check if user has specific role (returns boolean)
 */
export async function hasRole(requiredRole: string): Promise<boolean> {
  const session = await getAuthSession()
  if (!session || !session.user) return false
  return session.user.role === requiredRole
}

/**
 * Check if user has any of the specified roles
 */
export async function hasAnyRole(roles: string[]): Promise<boolean> {
  const session = await getAuthSession()
  if (!session || !session.user) return false
  return roles.includes(session.user.role)
}

/**
 * Get current user role
 */
export async function getCurrentRole(): Promise<string | null> {
  const session = await getAuthSession()
  return session?.user?.role ?? null
}

/**
 * Type-safe role check
 */
export type UserRole = 'ADMIN' | 'STUDENT' | 'ALUMNI'

export function isValidRole(role: any): role is UserRole {
  return ['ADMIN', 'STUDENT', 'ALUMNI'].includes(role)
}

/**
 * API Route protection helper
 * Use in Next.js API routes to enforce role-based access
 *
 * @example
 * export async function GET(request: Request) {
 *   const session = await protectRoute('ADMIN');
 *   if (!session) return new Response('Unauthorized', { status: 401 });
 *   // Your protected endpoint logic here
 * }
 */
export async function protectRoute(requiredRole: string) {
  const session = await getAuthSession()

  if (!session) {
    console.warn('[RBAC] Unauthenticated access attempt to protected route')
    return null
  }

  if (session.user.role !== requiredRole) {
    console.warn(
      `[RBAC] Unauthorized access attempt. Required: ${requiredRole}, Got: ${session.user.role}`
    )
    return null
  }

  return session
}

/**
 * Multi-role API route protection
 */
export async function protectRouteWithRoles(allowedRoles: string[]) {
  const session = await getAuthSession()

  if (!session) {
    console.warn('[RBAC] Unauthenticated access attempt to protected route')
    return null
  }

  if (!allowedRoles.includes(session.user.role)) {
    console.warn(
      `[RBAC] Unauthorized access attempt. Allowed: ${allowedRoles.join(', ')}, Got: ${session.user.role}`
    )
    return null
  }

  return session
}

/**
 * Audit log for access attempts
 */
export async function logAccessAttempt(
  action: string,
  resource: string,
  allowed: boolean
) {
  const session = await getAuthSession()
  
  const logEntry = {
    timestamp: new Date().toISOString(),
    user: session?.user?.email,
    role: session?.user?.role,
    action,
    resource,
    allowed,
  }

  // In production, this would log to database
  if (!allowed) {
    console.warn('[AUDIT]', JSON.stringify(logEntry))
  }
}
