// app/(dashboard)/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { FileText, Clock, CheckCircle } from 'lucide-react';

interface UserData {
  employeeId: string;
  name: string;
  email: string;
  boName: string;
  soName: string;
}

export default function DashboardPage() {
  const [user, setUser] = useState<UserData | null>(null);

  useEffect(() => {
    const currentUser = localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser');
    if (currentUser) {
      setUser(JSON.parse(currentUser));
    }
  }, []);

  if (!user) return null;

  return (
    <div className="p-4 lg:p-6">
      {/* Welcome Section */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white mb-1">
          Welcome back, {user.name.split(' ')[0]}!
        </h1>
        <p className="text-gray-400 text-sm">
          Generate and manage your India Post forms efficiently
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-xl p-4 border border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-400 text-sm">Forms Generated</p>
            <FileText className="w-4 h-4 text-indigo-400" />
          </div>
          <p className="text-2xl font-bold text-white">24</p>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-xl p-4 border border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-400 text-sm">Pending Approvals</p>
            <Clock className="w-4 h-4 text-yellow-400" />
          </div>
          <p className="text-2xl font-bold text-white">3</p>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-xl p-4 border border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-400 text-sm">Saved Templates</p>
            <CheckCircle className="w-4 h-4 text-green-400" />
          </div>
          <p className="text-2xl font-bold text-white">8</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-xl p-6 border border-gray-800">
        <h2 className="text-lg font-semibold text-white mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex items-center gap-3 p-3 hover:bg-gray-800/50 rounded-lg transition-colors">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                <FileText className="w-4 h-4 text-indigo-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-white">TD Bill Generated</p>
                <p className="text-xs text-gray-500">Today at {10 - item}:{30 - item * 10} AM</p>
              </div>
              <button className="text-xs text-indigo-400 hover:text-indigo-300">
                View
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}