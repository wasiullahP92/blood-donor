import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Activity,
  Droplet,
  LayoutDashboard,
  LogOut,
  MapPin,
  Settings,
  UserCog,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { AdminNavbar } from '../components/layout/AdminNavbar';
import { useAppContext } from '../context/AppContext';

const SIDEBAR_ITEMS = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/donors', label: 'Manage Donors', icon: Users },
  { to: '/admin/add-donor', label: 'Add New Donor', icon: UserPlus },
  { to: '/admin/blood-groups', label: 'Blood Groups', icon: Droplet },
  { to: '/admin/cities', label: 'Cities', icon: MapPin },
  { to: '/admin/users', label: 'User Management', icon: UserCog },
  { to: '/admin/activity-logs', label: 'Activity Logs', icon: Activity },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export function AdminLayout() {
  const { logout } = useAppContext();
  const navigate = useNavigate();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const handleLogout = async () => {
    setMobileSidebarOpen(false);
    await logout();
    navigate('/login');
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-150 ${
      isActive
        ? 'bg-[#D62839] text-white shadow-sm font-semibold'
        : 'text-[#202431] hover:bg-[#FFF1F2] hover:text-[#D62839]'
    }`;

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white px-4 py-5">
      <div className="space-y-6">
        {/* Sidebar Brand */}
        <div className="flex items-center justify-between px-1">
          <Link to="/admin" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D62839] text-white shadow-sm">
              <Droplet className="h-4 w-4 fill-current" />
            </span>
            <div className="leading-none">
              <span className="font-[var(--font-display)] text-base font-extrabold text-[#202431]">
                Life<span className="text-[#D62839]">Drop</span>
              </span>
              <p className="text-[11px] font-medium text-[#777777]">Admin Panel</p>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setMobileSidebarOpen(false)}
            className="rounded-lg p-1.5 text-[#777777] hover:bg-[#F3F4F6] lg:hidden cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1" aria-label="Admin sidebar">
          {SIDEBAR_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMobileSidebarOpen(false)}
              className={navLinkClass}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Sidebar Footer: Logout */}
      <div className="border-t border-[#E5E7EB] pt-4">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#D62839] transition-colors hover:bg-[#FFF1F2] cursor-pointer"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F8F9FB]">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-[#E5E7EB] bg-white lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">{SidebarContent}</div>
      </aside>

      {/* Mobile / Tablet Slide-over Sidebar */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#202431]/40 backdrop-blur-xs"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <aside className="relative z-10 h-full w-68 max-w-[85vw] border-r border-[#E5E7EB] bg-white shadow-xl animate-[var(--animate-fade-in)]">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <AdminNavbar onOpenMobileSidebar={() => setMobileSidebarOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 animate-[var(--animate-fade-in)]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
