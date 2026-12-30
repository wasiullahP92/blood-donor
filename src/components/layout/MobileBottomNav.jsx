import React from 'react';
import { NavLink } from 'react-router-dom';
import { Droplet, Home, LogIn, Search, User } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

/**
 * Clean mobile-only bottom navigation bar with active indicator.
 */
export function MobileBottomNav() {
  const { isAuthenticated } = useAppContext();

  const tabs = [
    { to: '/', label: 'Home', icon: Home, end: true },
    { to: '/donors', label: 'Find Donor', icon: Search },
    { to: '/become-donor', label: 'Donate', icon: Droplet },
    {
      to: isAuthenticated ? '/profile' : '/login',
      label: isAuthenticated ? 'Profile' : 'Sign In',
      icon: isAuthenticated ? User : LogIn,
    },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#E5E7EB] bg-white/95 backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-4 px-2 py-1.5">
        {tabs.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `relative flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-semibold transition-colors ${
                isActive ? 'text-[#DC2626]' : 'text-[#6B7280] hover:text-[#111827]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon className="h-5 w-5" />
                <span>{label}</span>
                {isActive && (
                  <span className="absolute bottom-0 h-0.5 w-8 rounded-full bg-[#DC2626]" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
