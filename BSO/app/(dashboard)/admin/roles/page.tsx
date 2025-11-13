'use client';

import { Key, Lock, ShieldAlert } from 'lucide-react';

export default function RolesPage() {
  const roles = [
    {
      id: 'admin',
      name: 'Admin',
      description: 'Full platform access',
      users: 3,
      permissions: 25
    },
    {
      id: 'student',
      name: 'Student',
      description: 'Limited user access',
      users: 156,
      permissions: 8
    },
    {
      id: 'alumni',
      name: 'Alumni',
      description: 'Alumni-specific features',
      users: 89,
      permissions: 12
    },
    {
      id: 'moderator',
      name: 'Moderator',
      description: 'Content moderation only',
      users: 0,
      permissions: 5
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Roles & Permissions</h1>
        <p className="text-gray-600 mt-2">Manage user roles and granular permissions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {roles.map((role) => (
          <div key={role.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{role.name}</h3>
                <p className="text-sm text-gray-600">{role.description}</p>
              </div>
              <ShieldAlert className="w-5 h-5 text-red-500" />
            </div>
            <div className="flex items-center gap-6 pt-4 border-t border-gray-200">
              <div>
                <p className="text-xs text-gray-500 uppercase">Users</p>
                <p className="text-lg font-bold text-gray-900">{role.users}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase">Permissions</p>
                <p className="text-lg font-bold text-gray-900">{role.permissions}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <Lock className="w-5 h-5 text-red-500" />
          <h3 className="text-lg font-semibold text-gray-900">Permissions Matrix</h3>
        </div>
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-sm text-gray-600">Permissions are organized by resource type:</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <Key className="w-4 h-4 text-gray-400" />
              <code className="bg-white px-2 py-1 rounded text-xs">user:read, user:create, user:update, user:delete</code>
            </li>
            <li className="flex items-center gap-2">
              <Key className="w-4 h-4 text-gray-400" />
              <code className="bg-white px-2 py-1 rounded text-xs">event:read, event:create, event:update, event:delete</code>
            </li>
            <li className="flex items-center gap-2">
              <Key className="w-4 h-4 text-gray-400" />
              <code className="bg-white px-2 py-1 rounded text-xs">job:read, job:create, job:update, job:delete</code>
            </li>
            <li className="flex items-center gap-2">
              <Key className="w-4 h-4 text-gray-400" />
              <code className="bg-white px-2 py-1 rounded text-xs">audit:read, settings:write, report:generate</code>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
