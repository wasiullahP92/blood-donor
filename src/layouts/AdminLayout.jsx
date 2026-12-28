import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Activity,
  ChevronsLeft,
  ChevronsRight,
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
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = async () => {
    setMobileSidebarOpen(false);
    await logout();
    navigate('/login');
  };

  const navLinkClass = (isCollapsed) => ({ isActive }) =>
    `flex items-center ${isCollapsed ? 'justify-center px-2.5' : 'gap-3 px-3.5'} rounded-xl py-2.5 text-sm font-medium transition-all duration-150 ${
      isActive
        ? 'bg-[#DC2626] text-white shadow-sm font-semibold'
        : 'text-[#111827] hover:bg-[#FEF2F2] hover:text-[#DC2626]'
    }`;

  const renderSidebar = (isMobile = false) => {
    const isCollapsed = !isMobile && collapsed;

    return (
      <div className="flex h-full flex-col justify-between bg-white px-3.5 py-5">
        <div className="space-y-6">
          {/* Sidebar Brand & Collapse Toggle */}
          <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between px-1'}`}>
            <Link to="/admin" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#DC2626] to-[#B91C1C] text-white shadow-sm">
                <Droplet className="h-4 w-4 fill-current" />
              </span>
              {!isCollapsed && (
                <div className="leading-none">
                  <span className="font-[var(--font-display)] text-base font-extrabold text-[#111827]">
                    Life<span className="text-[#DC2626]">Drop</span>
                  </span>
                  <p className="text-[11px] font-medium text-[#6B7280]">Admin Console</p>
                </div>
              )}
            </Link>

            {isMobile ? (
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(false)}
                className="rounded-lg p-1.5 text-[#6B7280] hover:bg-[#F3F4F6] cursor-pointer"
                aria-label="Close sidebar"
              >
                <X className="h-5 w-5" />
              </button>
            ) : (
              !isCollapsed && (
                <button
                  type="button"
                  onClick={() => setCollapsed(true)}
                  className="rounded-lg p-1.5 text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] cursor-pointer"
                  aria-label="Collapse sidebar"
                  title="Collapse sidebar"
                >
                  <ChevronsLeft className="h-4 w-4" />
                </button>
              )
            )}
          </div>

          {!isMobile && isCollapsed && (
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E7EB] text-[#6B7280] hover:bg-[#FEF2F2] hover:text-[#DC2626] cursor-pointer"
              aria-label="Expand sidebar"
              title="Expand sidebar"
            >
              <ChevronsRight className="h-4 w-4" />
            </button>
          )}

          {/* Navigation Links */}
          <nav className="space-y-1" aria-label="Admin sidebar">
            {SIDEBAR_ITEMS.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                title={isCollapsed ? label : undefined}
                onClick={() => setMobileSidebarOpen(false)}
                className={navLinkClass(isCollapsed)}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {!isCollapsed && <span className="truncate">{label}</span>}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Sidebar Footer: Logout */}
        <div className="border-t border-[#E5E7EB] pt-4">
          <button
            type="button"
            onClick={handleLogout}
            title={isCollapsed ? 'Logout' : undefined}
            className={`flex w-full items-center ${
              isCollapsed ? 'justify-center px-2.5' : 'gap-3 px-3.5'
            } rounded-xl py-2.5 text-sm font-semibold text-[#DC2626] transition-colors hover:bg-[#FEF2F2] cursor-pointer`}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {!isCollapsed && <span>Logout</span>}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-[#F9FAFB]">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden shrink-0 border-r border-[#E5E7EB] bg-white transition-all duration-200 lg:block ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="sticky top-0 h-screen overflow-y-auto">{renderSidebar(false)}</div>
      </aside>

      {/* Mobile / Tablet Slide-over Sidebar */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#111827]/45 backdrop-blur-xs"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <aside className="relative z-10 h-full w-68 max-w-[85vw] border-r border-[#E5E7EB] bg-white shadow-xl animate-[var(--animate-fade-in)]">
            {renderSidebar(true)}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <AdminNavbar onOpenMobileSidebar={() => setMobileSidebarOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 animate-[var(--animate-page-enter)]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
