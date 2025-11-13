'use client';

import { Download, Eye, Filter, Search } from 'lucide-react';
import { useState } from 'react';

export default function AuditLogsPage() {
  const [search, setSearch] = useState('');
  
  const logs = [
    { id: 1, admin: 'Admin User', action: 'USER_SUSPEND', resource: 'user', timestamp: new Date(), ip: '192.168.1.1', status: 'SUCCESS' },
    { id: 2, admin: 'Admin User', action: 'EVENT_DELETE', resource: 'event', timestamp: new Date(Date.now() - 3600000), ip: '192.168.1.1', status: 'SUCCESS' },
    { id: 3, admin: 'Admin User', action: 'USER_CREATE', resource: 'user', timestamp: new Date(Date.now() - 7200000), ip: '192.168.1.2', status: 'SUCCESS' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Audit Logs</h1>
        <p className="text-gray-600 mt-2">Complete audit trail of all admin actions</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search logs..."
            className="flex-1 outline-none text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button className="p-2 hover:bg-gray-100 rounded-lg" title="Filter">
          <Filter className="w-5 h-5 text-gray-600" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-lg" title="Download">
          <Download className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Logs Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Timestamp</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Admin</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Action</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Resource</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">IP Address</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {logs.map((log) => (
              <tr key={log.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-600">{log.timestamp.toLocaleString()}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{log.admin}</td>
                <td className="px-6 py-4 text-sm">
                  <code className="bg-gray-100 px-2 py-1 rounded text-xs">{log.action}</code>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{log.resource}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{log.ip}</td>
                <td className="px-6 py-4 text-sm">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    {log.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <button className="p-1 hover:bg-gray-100 rounded" title="View details">
                    <Eye className="w-4 h-4 text-gray-600" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
