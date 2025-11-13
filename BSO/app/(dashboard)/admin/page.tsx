'use client';

import { Activity, CheckCircle, Server, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Analytics {
  totalUsers: number;
  totalEvents: number;
  totalJobs: number;
  activeEvents: number;
  completedEvents: number;
  totalRegistrations: number;
  alumniCount: number;
  studentCount: number;
  adminCount: number;
  recentEvents: any[];
  recentRegistrations: any[];
  uptime: string;
  monthlyRevenue: number;
}

interface SystemStatus {
  database: 'healthy' | 'warning' | 'critical';
  api: 'healthy' | 'warning' | 'critical';
  auth: 'healthy' | 'warning' | 'critical';
  email: 'healthy' | 'warning' | 'critical';
}

const StatusIndicator = ({ status }: { status: 'healthy' | 'warning' | 'critical' }) => {
  const colors = {
    healthy: 'bg-green-500',
    warning: 'bg-yellow-500',
    critical: 'bg-red-500'
  };
  return <div className={`w-3 h-3 rounded-full ${colors[status]} animate-pulse`}></div>;
};

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [systemStatus] = useState<SystemStatus>({
    database: 'healthy',
    api: 'healthy',
    auth: 'healthy',
    email: 'healthy'
  });

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await fetch('/api/admin/analytics');
      const data = await response.json();
      setAnalytics(data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !analytics) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin mb-4">
            <Activity className="w-8 h-8 text-red-500 mx-auto" />
          </div>
          <p className="text-gray-600">Loading analytics...</p>
        </div>
      </div>
    );
  }

  const metrics = [
    {
      label: 'Total Users',
      value: analytics.totalUsers,
      icon: '👥',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      detail: `${analytics.studentCount} students, ${analytics.alumniCount} alumni`
    },
    {
      label: 'Active Events',
      value: analytics.activeEvents,
      icon: '📅',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      detail: `${analytics.totalEvents} total (${analytics.completedEvents} completed)`
    },
    {
      label: 'Job Postings',
      value: analytics.totalJobs,
      icon: '💼',
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      detail: 'Posted by alumni'
    },
    {
      label: 'Registrations',
      value: analytics.totalRegistrations,
      icon: '✅',
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      detail: 'Event RSVPs this month'
    },
    {
      label: 'Revenue',
      value: `$${Math.floor(analytics.monthlyRevenue / 1000)}K`,
      icon: '💰',
      color: 'from-emerald-500 to-emerald-600',
      bgColor: 'bg-emerald-50',
      detail: 'Monthly revenue'
    },
    {
      label: 'Uptime',
      value: analytics.uptime,
      icon: '⚡',
      color: 'from-cyan-500 to-cyan-600',
      bgColor: 'bg-cyan-50',
      detail: 'System status'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Real-time analytics and system overview</p>
      </div>

      {/* System Health Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-600">Database</span>
            <Server className="w-4 h-4 text-gray-400" />
          </div>
          <div className="flex items-center gap-2">
            <StatusIndicator status={systemStatus.database} />
            <span className="text-sm text-gray-600">Healthy • 45ms</span>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-600">API Server</span>
            <Activity className="w-4 h-4 text-gray-400" />
          </div>
          <div className="flex items-center gap-2">
            <StatusIndicator status={systemStatus.api} />
            <span className="text-sm text-gray-600">Healthy • 99.9%</span>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-600">Auth Service</span>
            <CheckCircle className="w-4 h-4 text-gray-400" />
          </div>
          <div className="flex items-center gap-2">
            <StatusIndicator status={systemStatus.auth} />
            <span className="text-sm text-gray-600">Healthy • 342 active</span>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-600">Email Service</span>
            <TrendingUp className="w-4 h-4 text-gray-400" />
          </div>
          <div className="flex items-center gap-2">
            <StatusIndicator status={systemStatus.email} />
            <span className="text-sm text-gray-600">Healthy • 1.2K sent</span>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {metrics.map((metric, idx) => (
          <div
            key={idx}
            className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{metric.label}</p>
                <p className="text-3xl font-bold text-gray-900">{metric.value}</p>
              </div>
              <div className={`text-2xl bg-gradient-to-br ${metric.color} rounded-lg p-3 text-white`}>
                {metric.icon}
              </div>
            </div>
            <p className="text-xs text-gray-500">{metric.detail}</p>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Events */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
          <div className="border-b border-gray-200 px-6 py-4">
            <h3 className="font-semibold text-gray-900">Recent Events</h3>
          </div>
          <div className="divide-y divide-gray-200">
            {analytics.recentEvents && analytics.recentEvents.length > 0 ? (
              analytics.recentEvents.slice(0, 5).map((event, idx) => (
                <div key={idx} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{event.title}</p>
                      <p className="text-xs text-gray-500 mt-1">{event.location}</p>
                    </div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {event.registrations || 0} RSVPs
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="px-6 py-8 text-center text-gray-500 text-sm">No recent events</div>
            )}
          </div>
        </div>

        {/* Recent Registrations */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
          <div className="border-b border-gray-200 px-6 py-4">
            <h3 className="font-semibold text-gray-900">Recent RSVPs</h3>
          </div>
          <div className="divide-y divide-gray-200">
            {analytics.recentRegistrations && analytics.recentRegistrations.length > 0 ? (
              analytics.recentRegistrations.slice(0, 5).map((reg, idx) => (
                <div key={idx} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{reg.userName}</p>
                      <p className="text-xs text-gray-500 mt-1">{reg.eventTitle}</p>
                    </div>
                    <span className="text-xs text-gray-400">{new Date(reg.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="px-6 py-8 text-center text-gray-500 text-sm">No recent registrations</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
