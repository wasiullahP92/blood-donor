import React from 'react';
import { NavLink } from 'react-router-dom';
import { AlertTriangle, Droplet, Home, LogIn, Search, User } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';

/**
 * Clean mobile-only bottom navigation bar:
 * Home / Find Donor / Emergency / Donate / Profile
 */
export function MobileBottomNav({ onOpenEmergency }) {
  const { isAuthenticated } = useAppContext();
  const { t } = useLanguage();

  const itemClass = ({ isActive }) =>
    `relative flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-semibold transition-colors ${
      isActive ? 'text-[#DC2626]' : 'text-[#6B7280] hover:text-[#111827]'
    }`;

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#E5E7EB] bg-white/95 backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-5 px-1.5 py-1.5">
        <NavLink to="/" end className={itemClass}>
          {({ isActive }) => (
            <>
              <Home className="h-5 w-5" />
              <span>{t('bottomHome')}</span>
              {isActive && (
                <span className="absolute bottom-0 h-0.5 w-7 rounded-full bg-[#DC2626]" />
              )}
            </>
          )}
        </NavLink>

        <NavLink to="/donors" className={itemClass}>
          {({ isActive }) => (
            <>
              <Search className="h-5 w-5" />
              <span>{t('bottomFind')}</span>
              {isActive && (
                <span className="absolute bottom-0 h-0.5 w-7 rounded-full bg-[#DC2626]" />
              )}
            </>
          )}
        </NavLink>

        <button
          type="button"
          onClick={onOpenEmergency}
          className="relative flex flex-col items-center justify-center gap-1 rounded-xl py-1 text-[11px] font-bold text-[#DC2626] cursor-pointer"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DC2626] text-white shadow-sm">
            <AlertTriangle className="h-4 w-4" />
          </span>
          <span>{t('bottomEmergency')}</span>
        </button>

        <NavLink to="/become-donor" className={itemClass}>
          {({ isActive }) => (
            <>
              <Droplet className="h-5 w-5" />
              <span>{t('bottomDonate')}</span>
              {isActive && (
                <span className="absolute bottom-0 h-0.5 w-7 rounded-full bg-[#DC2626]" />
              )}
            </>
          )}
        </NavLink>

        <NavLink
          to={isAuthenticated ? '/profile' : '/login'}
          className={itemClass}
        >
          {({ isActive }) => (
            <>
              {isAuthenticated ? (
                <User className="h-5 w-5" />
              ) : (
                <LogIn className="h-5 w-5" />
              )}
              <span>{isAuthenticated ? t('bottomProfile') : t('bottomSignIn')}</span>
              {isActive && (
                <span className="absolute bottom-0 h-0.5 w-7 rounded-full bg-[#DC2626]" />
              )}
            </>
          )}
        </NavLink>
      </div>
    </nav>
  );
}
