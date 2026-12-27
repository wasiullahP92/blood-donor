import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Droplet,
  LogIn,
  LogOut,
  Menu,
  ShieldCheck,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { Button } from '../common';

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/donors', label: 'Find Donors' },
  { to: '/become-donor', label: 'Register as Donor' },
  { to: '/about', label: 'About Us' },
];

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export function Navbar() {
  const { user, isAuthenticated, logout } = useAppContext();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setAccountMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    setAccountMenuOpen(false);
    setMobileOpen(false);
    await logout();
    navigate('/');
  };

  const linkClass = ({ isActive }) =>
    `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
      isActive
        ? 'bg-[#FFF1F2] text-[#D62839] font-semibold'
        : 'text-[#202431] hover:bg-[#F3F4F6] hover:text-[#D62839]'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-200 backdrop-blur-md ${
        scrolled
          ? 'border-[#E5E7EB] bg-white/95 shadow-sm'
          : 'border-[#E5E7EB]/70 bg-white/90'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* LifeDrop Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D62839] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            <Droplet className="h-5 w-5 fill-current" />
          </span>
          <div className="leading-none">
            <span className="font-[var(--font-display)] text-lg font-extrabold tracking-tight text-[#202431]">
              Life<span className="text-[#D62839]">Drop</span>
            </span>
            <p className="text-[11px] font-medium text-[#777777]">Donor Directory</p>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navLinks.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Account / Auth Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          {isAuthenticated ? (
            <>
              <Link to="/become-donor">
                <Button variant="secondary" size="sm" leftIcon={UserPlus}>
                  Become a Donor
                </Button>
              </Link>

              {/* User Account Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setAccountMenuOpen((prev) => !prev)}
                  className="flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-sm font-semibold text-[#202431] transition-colors hover:border-[#D62839]/40 hover:bg-[#FFF1F2]/40 cursor-pointer"
                  aria-expanded={accountMenuOpen}
                  aria-haspopup="menu"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#D62839] text-xs font-bold text-white">
                    {getInitials(user?.full_name || user?.email || 'U')}
                  </span>
                  <span className="max-w-28 truncate">{user?.full_name || 'Account'}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#777777] transition-transform duration-150 ${
                      accountMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {accountMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-56 rounded-2xl border border-[#E5E7EB] bg-white p-1.5 shadow-[var(--shadow-card-hover)] animate-[var(--animate-fade-in)]"
                  >
                    <div className="border-b border-[#E5E7EB] px-3 py-2.5">
                      <p className="truncate text-sm font-semibold text-[#202431]">
                        {user?.full_name}
                      </p>
                      <p className="truncate text-xs text-[#777777]">{user?.email}</p>
                    </div>

                    <div className="py-1">
                      <Link
                        to="/profile"
                        onClick={() => setAccountMenuOpen(false)}
                        role="menuitem"
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-[#202431] hover:bg-[#FFF1F2] hover:text-[#D62839]"
                      >
                        <User className="h-4 w-4" />
                        My Profile
                      </Link>

                      <Link
                        to="/admin"
                        onClick={() => setAccountMenuOpen(false)}
                        role="menuitem"
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-[#202431] hover:bg-[#FFF1F2] hover:text-[#D62839]"
                      >
                        <ShieldCheck className="h-4 w-4" />
                        Admin Console
                      </Link>
                    </div>

                    <div className="border-t border-[#E5E7EB] pt-1">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-[#D62839] hover:bg-[#FFF1F2] cursor-pointer"
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm" leftIcon={LogIn}>
                  Login
                </Button>
              </Link>
              <Link to="/become-donor">
                <Button variant="primary" size="sm" leftIcon={UserPlus}>
                  Become a Donor
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] text-[#202431] hover:bg-[#F3F4F6] lg:hidden cursor-pointer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Fullscreen Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 top-16 z-50 flex flex-col justify-between bg-white px-6 py-8 lg:hidden animate-[var(--animate-page-enter)]">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {navLinks.map((item, idx) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                style={{ animationDelay: `${idx * 55}ms` }}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-3.5 font-[var(--font-display)] text-xl font-bold transition-colors animate-[var(--animate-slide-up)] ${
                    isActive
                      ? 'bg-[#FFF1F2] text-[#D62839]'
                      : 'text-[#202431] hover:bg-[#F8F9FB]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            {isAuthenticated && (
              <NavLink
                to="/profile"
                onClick={() => setMobileOpen(false)}
                style={{ animationDelay: `${navLinks.length * 55}ms` }}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-3.5 font-[var(--font-display)] text-xl font-bold transition-colors animate-[var(--animate-slide-up)] ${
                    isActive
                      ? 'bg-[#FFF1F2] text-[#D62839]'
                      : 'text-[#202431] hover:bg-[#F8F9FB]'
                  }`
                }
              >
                My Profile
              </NavLink>
            )}
          </nav>

          {isAuthenticated ? (
            <div className="space-y-3 border-t border-[#E5E7EB] pt-5">
              <div className="flex items-center gap-3 px-1">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D62839] text-xs font-bold text-white">
                  {getInitials(user?.full_name || user?.email || 'U')}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#202431]">
                    {user?.full_name}
                  </p>
                  <p className="truncate text-xs text-[#777777]">{user?.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Link to="/admin" onClick={() => setMobileOpen(false)}>
                  <Button variant="outline" size="md" fullWidth leftIcon={ShieldCheck}>
                    Admin
                  </Button>
                </Link>
                <Button
                  variant="secondary"
                  size="md"
                  fullWidth
                  leftIcon={LogOut}
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 border-t border-[#E5E7EB] pt-5">
              <Link to="/login" onClick={() => setMobileOpen(false)}>
                <Button variant="outline" size="md" fullWidth leftIcon={LogIn}>
                  Login
                </Button>
              </Link>
              <Link to="/become-donor" onClick={() => setMobileOpen(false)}>
                <Button variant="primary" size="md" fullWidth leftIcon={UserPlus}>
                  Become a Donor
                </Button>
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
