import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Footer } from '../components/layout/Footer';
import { MobileBottomNav } from '../components/layout/MobileBottomNav';
import { Navbar } from '../components/layout/Navbar';

/**
 * PublicLayout wraps all public-facing pages with the Navbar, Footer,
 * mobile bottom navigation, and smooth route transitions.
 */
export function PublicLayout() {
  const location = useLocation();

  return (
    <div className="flex min-h-screen flex-col bg-[#F9FAFB] pb-16 lg:pb-0">
      <Navbar />
      <main
        key={location.pathname}
        className="flex-1 animate-[var(--animate-page-enter)]"
      >
        <Outlet />
      </main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
}
