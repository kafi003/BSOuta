'use client';

import {
  Activity,
  AlertCircle,
  Briefcase,
  Calendar,
  LayoutGrid,
  LogOut,
  Menu,
  PieChart,
  Settings,
  Shield,
  Users,
  X
} from 'lucide-react';
import { signOut, useSession } from 'next-auth/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

interface NavItem {
  name: string;
  href: string;
  icon: any;
  requiredRole: string;
}

export default function AdminLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    setMounted(true);
  }, []);

  // ============================================
  // 🔐 ROLE-BASED ACCESS CONTROL (RBAC)
  // ============================================
  useEffect(() => {
    if (mounted && status !== 'loading') {
      if (!session || session.user.role !== 'ADMIN') {
        console.warn('[RBAC] Non-admin user attempted admin access');
        router.push('/');
      }
    }
  }, [session, router, mounted, status]);

  const adminNavItems: NavItem[] = [
    { name: 'Dashboard', href: '/admin', icon: LayoutGrid, requiredRole: 'ADMIN' },
    { name: 'User Management', href: '/admin/users', icon: Users, requiredRole: 'ADMIN' },
    { name: 'Roles & Permissions', href: '/admin/roles', icon: Shield, requiredRole: 'ADMIN' },
    { name: 'Security', href: '/admin/security', icon: AlertCircle, requiredRole: 'ADMIN' },
    { name: 'Analytics', href: '/admin/analytics', icon: PieChart, requiredRole: 'ADMIN' },
    { name: 'Events', href: '/admin/events', icon: Calendar, requiredRole: 'ADMIN' },
    { name: 'Jobs', href: '/admin/jobs', icon: Briefcase, requiredRole: 'ADMIN' },
    { name: 'Settings', href: '/admin/settings', icon: Settings, requiredRole: 'ADMIN' },
    { name: 'System', href: '/admin/system', icon: Activity, requiredRole: 'ADMIN' },
  ];

  const visibleNavItems = adminNavItems.filter(
    item => session?.user?.role === item.requiredRole
  );

  if (!mounted || status === 'loading' || !session || session.user.role !== 'ADMIN') {
    return null;
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <div
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-slate-950 text-white transition-all duration-300 flex flex-col border-r border-slate-900`}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-900">
          {sidebarOpen && (
            <h1 className="text-lg font-bold truncate">BSO Admin</h1>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1 hover:bg-slate-800 rounded-lg transition-colors"
          >
            {sidebarOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-2 px-2">
            {visibleNavItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors group"
                >
                  <item.icon className="w-5 h-5 flex-shrink-0 text-red-400 group-hover:text-red-300" />
                  {sidebarOpen && (
                    <span className="text-sm font-medium truncate group-hover:text-red-300">
                      {item.name}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-slate-900 p-4 space-y-3">
          {sidebarOpen && (
            <div className="text-xs text-slate-400">
              <p className="truncate font-medium text-slate-300">{session?.user?.email}</p>
              <p className="text-xs text-red-400 font-semibold">Admin</p>
            </div>
          )}
          <button
            onClick={() => signOut({ redirect: true })}
            className="w-full flex items-center gap-3 px-3 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors text-sm font-medium"
          >
            <LogOut className="w-4 h-4 flex-shrink-0" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shadow-sm">
          <div className="text-sm text-gray-500">
            <p>Enterprise Admin Panel</p>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-sm text-gray-600">
              {new Date().toLocaleTimeString()}
            </p>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
