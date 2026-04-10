// app/(dashboard)/components/Navbar.tsx
'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Search,
  Menu,
  X,
  LogOut,
  User,
  Mail,
  Building,
  Building2,
  Settings,
  Bell,
  IndianRupee,
  Form
} from 'lucide-react';
import { button } from 'framer-motion/m';

interface UserData {
  employeeId: string;
  name: string;
  email: string;
  boName: string;
  soName: string;
}

interface NavbarProps {
  onMenuClick: () => void;
}

export default function Navbar({ onMenuClick }: NavbarProps) {
  const router = useRouter();
  const [user, setUser] = useState<UserData | null>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const profileModalRef = useRef<HTMLDivElement>(null);
  const profileButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const currentUser = localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser');
    if (currentUser) {
      setUser(JSON.parse(currentUser));
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isProfileModalOpen &&
        profileModalRef.current &&
        !profileModalRef.current.contains(event.target as Node) &&
        profileButtonRef.current &&
        !profileButtonRef.current.contains(event.target as Node)
      ) {
        setIsProfileModalOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isProfileModalOpen]);

  const getUserInitials = (name: string) => {
    if (!name) return '?';
    const names = name.split(' ');
    if (names.length >= 2) {
      return `${names[0][0]}${names[1][0]}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    sessionStorage.removeItem('currentUser');
    router.push('/login');
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-40 bg-gray-900/95 backdrop-blur-md border-b border-gray-800">
        <div className="px-4 lg:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Left section */}
            <div className="flex items-center gap-3">
              <button
                  id="menu-button"
                  onClick={onMenuClick}
                  className="lg:hidden p-2 hover:bg-gray-800 rounded-lg transition-colors"
                >
                  <Menu className="w-5 h-5 text-gray-400" />
              </button>

              <Link href="/dashboard" className="flex items-center gap-2">
                <div className="p-1.5 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg shadow-lg shadow-orange-500/25">
                  <Form className="w-4 h-4 text-white" />
                </div>
                <span className="text-lg font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent hidden sm:block">
                  Bills Generator
                </span>
                <span className="text-lg font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent sm:hidden">
                  IPF
                </span>
              </Link>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-xl mx-4 lg:mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search forms..."
                  className="w-full pl-10 pr-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:border-indigo-500 focus:outline-none text-white text-sm placeholder-gray-500"
                />
              </div>
            </div>

            {/* Right section */}
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors relative">
                <Bell className="w-5 h-5 text-gray-400" />
              </button>

              {user && (
                <button
                  ref={profileButtonRef}
                  onClick={() => setIsProfileModalOpen(!isProfileModalOpen)}
                  className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-semibold text-sm hover:shadow-lg hover:shadow-indigo-500/25 transition-all"
                >
                  {getUserInitials(user.name)}
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Profile Modal */}
      {isProfileModalOpen && user && (
        <div
          ref={profileModalRef}
          className="fixed top-20 right-4 z-50 w-80 bg-gray-900 border border-gray-700 rounded-xl shadow-2xl overflow-hidden"
        >
          <div className="p-4 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 border-b border-gray-800">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-semibold text-lg">
                {getUserInitials(user.name)}
              </div>
              <div className="flex-1">
                <h3 className="text-white font-semibold">{user.name}</h3>
                <p className="text-gray-400 text-xs">Employee ID: {user.employeeId}</p>
              </div>
            </div>
          </div>

          <div className="p-4 space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-gray-500" />
              <span className="text-gray-300">{user.email}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Building className="w-4 h-4 text-gray-500" />
              <span className="text-gray-300">BO: {user.boName}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Building2 className="w-4 h-4 text-gray-500" />
              <span className="text-gray-300">SO: {user.soName}</span>
            </div>
          </div>

          <div className="border-t border-gray-800">
            <button
              onClick={handleLogout}
              className="w-full px-4 py-3 text-left hover:bg-gray-800 transition-colors flex items-center gap-3 text-sm"
            >
              <LogOut className="w-4 h-4 text-red-400" />
              <span className="text-red-400">Logout</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}