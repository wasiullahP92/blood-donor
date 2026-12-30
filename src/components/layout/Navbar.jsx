import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Droplet,
  Languages,
  LogIn,
  LogOut,
  Menu,
  Moon,
  ShieldCheck,
  Sun,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import { Button } from '../common';

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export function Navbar() {
  const { user, isAuthenticated, logout, theme, toggleTheme } = useAppContext();
  const { lang, toggleLanguage, t } = useLanguage();
  const navigate = useNavigate();

  const navLinks = [
    { to: '/', label: t('navHome'), end: true },
    { to: '/donors', label: t('navFindDonors') },
    { to: '/requests', label: t('navRequests') },
    { to: '/become-donor', label: t('navBecomeDonor') },
    { to: '/about', label: t('navAbout') },
  ];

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
        ? 'bg-[#FEF2F2] text-[#DC2626] font-semibold'
        : 'text-[#111827] hover:bg-[#F3F4F6] hover:text-[#DC2626]'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-200 backdrop-blur-md ${
        scrolled
          ? 'border-[#E5E7EB] bg-white/95 shadow-sm'
          : 'border-[#E5E7EB]/75 bg-white/90'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* LifeDrop Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#DC2626] to-[#B91C1C] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            <Droplet className="h-5 w-5 fill-current" />
          </span>
          <div className="leading-none">
            <span className="font-[var(--font-display)] text-lg font-extrabold tracking-tight text-[#111827]">
              Life<span className="text-[#DC2626]">Drop</span>
            </span>
            <p className="text-[11px] font-medium text-[#6B7280]">Donor Network</p>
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
        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={toggleLanguage}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-2.5 text-xs font-bold text-[#111827] hover:bg-[#F3F4F6] cursor-pointer"
            aria-label="Toggle language"
            title="Switch English / Urdu"
          >
            <Languages className="h-3.5 w-3.5 text-[#DC2626]" />
            <span>{lang === 'en' ? 'اردو' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#F3F4F6] cursor-pointer"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          {isAuthenticated ? (
            <>
              <Link to="/become-donor">
                <Button variant="secondary" size="sm" leftIcon={UserPlus}>
                  Become a Donor
                </Button>
              </Link>

              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setAccountMenuOpen((prev) => !prev)}
                  className="flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-sm font-semibold text-[#111827] transition-colors hover:border-[#DC2626]/40 hover:bg-[#FEF2F2]/40 cursor-pointer"
                  aria-expanded={accountMenuOpen}
                  aria-haspopup="menu"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#DC2626] text-xs font-bold text-white">
                    {getInitials(user?.full_name || user?.email || 'U')}
                  </span>
                  <span className="max-w-28 truncate">{user?.full_name || 'Account'}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#6B7280] transition-transform duration-150 ${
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
                      <p className="truncate text-sm font-semibold text-[#111827]">
                        {user?.full_name}
                      </p>
                      <p className="truncate text-xs text-[#6B7280]">{user?.email}</p>
                    </div>

                    <div className="py-1">
                      <Link
                        to="/profile"
                        onClick={() => setAccountMenuOpen(false)}
                        role="menuitem"
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-[#111827] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
                      >
                        <User className="h-4 w-4" />
                        My Profile
                      </Link>

                      <Link
                        to="/admin"
                        onClick={() => setAccountMenuOpen(false)}
                        role="menuitem"
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-[#111827] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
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
                        className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-[#DC2626] hover:bg-[#FEF2F2] cursor-pointer"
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
              <Link to="/register">
                <Button variant="primary" size="sm" leftIcon={UserPlus}>
                  Register
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Actions: Language + Theme Toggle + Menu Button */}
        <div className="flex items-center gap-1.5 lg:hidden">
          <button
            type="button"
            onClick={toggleLanguage}
            className="inline-flex h-10 items-center rounded-xl border border-[#E5E7EB] px-2.5 text-xs font-bold text-[#111827] hover:bg-[#F3F4F6] cursor-pointer"
            aria-label="Toggle language"
          >
            {lang === 'en' ? 'اردو' : 'EN'}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] text-[#111827] hover:bg-[#F3F4F6] cursor-pointer"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] text-[#111827] hover:bg-[#F3F4F6] cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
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
                      ? 'bg-[#FEF2F2] text-[#DC2626]'
                      : 'text-[#111827] hover:bg-[#F9FAFB]'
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
                      ? 'bg-[#FEF2F2] text-[#DC2626]'
                      : 'text-[#111827] hover:bg-[#F9FAFB]'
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
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DC2626] text-xs font-bold text-white">
                  {getInitials(user?.full_name || user?.email || 'U')}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#111827]">
                    {user?.full_name}
                  </p>
                  <p className="truncate text-xs text-[#6B7280]">{user?.email}</p>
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
              <Link to="/register" onClick={() => setMobileOpen(false)}>
                <Button variant="primary" size="md" fullWidth leftIcon={UserPlus}>
                  Register
                </Button>
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
