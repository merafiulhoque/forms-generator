// app/(dashboard)/components/Sidebar.tsx
'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  FileText,
  Calendar,
  Home,
  Clock,
  CheckCircle,
  ChevronRight,
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isOpen && window.innerWidth < 1024) {
        const sidebar = document.getElementById('sidebar');
        const menuButton = document.getElementById('menu-button');
        if (
          sidebar &&
          !sidebar.contains(event.target as Node) &&
          menuButton &&
          !menuButton.contains(event.target as Node)
        ) {
          onClose();
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  const isActive = (path: string) => pathname === path;

  return (
    <>
      <aside
        id="sidebar"
        className={`
          fixed top-16 left-0 bottom-0 w-64 bg-gray-900/95 backdrop-blur-md border-r border-gray-800 
          transition-transform duration-300 ease-in-out z-30 overflow-y-auto
          lg:translate-x-0
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="p-4">
          {/* TD Bill Generate Button */}
          <div className="mb-6">
            <Link
              href="/td-bill"
              onClick={() => onClose()}
              className="w-full p-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl font-medium transition-all transform hover:scale-[1.02] shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 group"
            >
              <FileText className="w-5 h-5" />
              <span>Generate TD Bill</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Navigation */}
          <div className="space-y-1">
            <Link
              href="/dashboard"
              onClick={() => onClose()}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group ${
                isActive('/dashboard')
                  ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-600/30'
                  : 'text-gray-300 hover:bg-gray-800'
              }`}
            >
              <Home className={`w-4 h-4 ${isActive('/dashboard') ? 'text-indigo-400' : 'text-gray-500 group-hover:text-indigo-400'}`} />
              <span className="text-sm">Dashboard</span>
            </Link>

            <div className="pt-4 pb-2">
              <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Forms
              </p>
            </div>

            <Link
              href="/dashboard/td-bill"
              onClick={() => onClose()}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group ${
                isActive('/dashboard/td-bill')
                  ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-600/30'
                  : 'text-gray-300 hover:bg-gray-800'
              }`}
            >
              <FileText className={`w-4 h-4 ${isActive('/dashboard/td-bill') ? 'text-emerald-400' : 'text-gray-500 group-hover:text-emerald-400'}`} />
              <span className="text-sm">TD Bill <span className='text-emerald-600 text-xs pl-3 animate-pulse'>working now</span></span>
            </Link>

            <Link
              href="/dashboard/substitute-bill"
              onClick={() => onClose()}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group ${
                isActive('/dashboard/substitute-bill')
                  ? 'bg-purple-600/20 text-purple-400 border border-purple-600/30'
                  : 'text-gray-300 hover:bg-gray-800'
              }`}
            >
              <FileText className={`w-4 h-4 ${isActive('/dashboard/substitute-bill') ? 'text-purple-400' : 'text-gray-500 group-hover:text-purple-400'}`} />
              <span className="text-sm">Substitute Bill <span className='inline-block my-auto text-red-400 text-[10px] pl-1 animate-pulse'>coming soon</span></span>
            </Link>

            <Link
              href="/dashboard/paid-leave-bill"
              onClick={() => onClose()}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group ${
                isActive('/dashboard/paid-leave-bill')
                  ? 'bg-blue-600/20 text-blue-400 border border-blue-600/30'
                  : 'text-gray-300 hover:bg-gray-800'
              }`}
            >
              <Calendar className={`w-4 h-4 ${isActive('/dashboard/paid-leave-bill') ? 'text-blue-400' : 'text-gray-500 group-hover:text-blue-400'}`} />
              <span className="text-sm">Paid Leave Bill <span className='inline-block my-auto text-red-400 text-[10px] pl-1 animate-pulse'>coming soon</span></span>
            </Link>

            <div className="pt-4 pb-2">
              <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                History
              </p>
            </div>

            <Link
              href="/recent-forms"
              onClick={() => onClose()}
              className="flex items-center gap-3 px-3 py-2.5 text-gray-300 hover:bg-gray-800 rounded-lg transition-colors group"
            >
              <Clock className="w-4 h-4 text-gray-500 group-hover:text-indigo-400" />
              <span className="text-sm">Recent Forms</span>
            </Link>

            <Link
              href="/saved-templates"
              onClick={() => onClose()}
              className="flex items-center gap-3 px-3 py-2.5 text-gray-300 hover:bg-gray-800 rounded-lg transition-colors group"
            >
              <CheckCircle className="w-4 h-4 text-gray-500 group-hover:text-green-400" />
              <span className="text-sm">Saved Templates</span>
            </Link>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-20 lg:hidden"
          onClick={onClose}
        />
      )}
    </>
  );
}