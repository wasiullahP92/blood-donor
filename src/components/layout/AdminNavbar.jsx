import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  ChevronDown,
  Droplet,
  ExternalLink,
  LogOut,
  Menu,
  Moon,
  Search,
  Settings,
  Sun,
} from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { ADMIN_NOTIFICATIONS } from '../../data/adminMockData';

const ROUTE_TITLES = {
  '/admin': 'Overview',
  '/admin/donors': 'Manage Donors',
  '/admin/add-donor': 'Add New Donor',
  '/admin/blood-groups': 'Blood Groups',
  '/admin/cities': 'Cities',
  '/admin/users': 'User Management',
  '/admin/activity-logs': 'Activity Logs',
  '/admin/settings': 'Settings',
};

export function AdminNavbar({ onOpenMobileSidebar }) {
  const { user, logout, theme, toggleTheme } = useAppContext();
  const location = useLocation();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifications, setNotifications] = useState(ADMIN_NOTIFICATIONS);

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  const pageTitle = ROUTE_TITLES[location.pathname] || 'Admin Console';
  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    const handleOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    navigate(q ? `/admin/donors?q=${encodeURIComponent(q)}` : '/admin/donors');
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const handleLogout = async () => {
    setProfileOpen(false);
    await logout();
    navigate('/login');
  };

  const adminName = user?.full_name || 'Admin User';
  const adminEmail = user?.email || 'admin@lifedrop.org';

  return (
    <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Mobile Menu + Logo (mobile) + Page Title */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] text-[#111827] hover:bg-[#F3F4F6] lg:hidden cursor-pointer"
            aria-label="Open admin sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link to="/admin" className="flex items-center gap-2 lg:hidden">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#DC2626] text-white">
              <Droplet className="h-4 w-4 fill-current" />
            </span>
          </Link>

          <div className="min-w-0">
            <h1 className="truncate font-[var(--font-display)] text-lg font-bold text-[#111827] sm:text-xl">
              {pageTitle}
            </h1>
          </div>
        </div>

        {/* Center/Right: Search Bar, Notifications, Admin Profile Dropdown */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <form onSubmit={handleSearch} className="relative hidden md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search donors or city..."
              className="h-10 w-56 lg:w-64 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] pl-9 pr-3 text-sm text-[#111827] placeholder:text-[#6B7280] transition-all focus:border-[#DC2626] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#DC2626]/15"
            />
          </form>

          {/* Day / Night Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#F9FAFB] cursor-pointer"
            aria-label={theme === 'dark' ? 'Switch to day mode' : 'Switch to night mode'}
            title={theme === 'dark' ? 'Day mode' : 'Night mode'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#F9FAFB] cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#DC2626]" />
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-[#E5E7EB] bg-white p-2 shadow-[var(--shadow-card-hover)] animate-[var(--animate-fade-in)]">
                <div className="flex items-center justify-between border-b border-[#E5E7EB] px-3 py-2">
                  <span className="text-xs font-bold uppercase tracking-wide text-[#111827]">
                    Notifications
                  </span>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={handleMarkAllRead}
                      className="text-xs font-semibold text-[#DC2626] hover:underline cursor-pointer"
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                <div className="divide-y divide-[#E5E7EB]/70">
                  {notifications.map((item) => (
                    <div
                      key={item.id}
                      className={`px-3 py-2.5 text-xs ${
                        item.unread ? 'bg-[#FEF2F2]/40' : ''
                      }`}
                    >
                      <p className="font-medium text-[#111827]">{item.title}</p>
                      <p className="mt-0.5 text-[#6B7280]">{item.time}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Admin Profile Dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              className="flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-sm font-semibold text-[#111827] hover:border-[#DC2626]/40 cursor-pointer"
              aria-expanded={profileOpen}
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#DC2626] text-xs font-bold text-white">
                {adminName.slice(0, 2).toUpperCase()}
              </span>
              <span className="hidden max-w-28 truncate sm:inline">{adminName}</span>
              <ChevronDown className="h-4 w-4 text-[#6B7280]" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-[#E5E7EB] bg-white p-1.5 shadow-[var(--shadow-card-hover)] animate-[var(--animate-fade-in)]">
                <div className="border-b border-[#E5E7EB] px-3 py-2.5">
                  <p className="truncate text-sm font-semibold text-[#111827]">{adminName}</p>
                  <p className="truncate text-xs text-[#6B7280]">{adminEmail}</p>
                </div>

                <div className="py-1">
                  <Link
                    to="/"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-[#111827] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Public Website
                  </Link>
                  <Link
                    to="/admin/settings"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-[#111827] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
                  >
                    <Settings className="h-4 w-4" />
                    Settings
                  </Link>
                </div>

                <div className="border-t border-[#E5E7EB] pt-1">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-[#DC2626] hover:bg-[#FEF2F2] cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
