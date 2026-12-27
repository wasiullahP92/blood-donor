import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Footer } from '../components/layout/Footer';
import { Navbar } from '../components/layout/Navbar';

/**
 * PublicLayout wraps all public-facing pages with the Navbar, Footer,
 * and a smooth page-transition animation on route changes.
 */
export function PublicLayout() {
  const location = useLocation();

  return (
    <div className="flex min-h-screen flex-col bg-[#F9FAFB]">
      <Navbar />
      <main
        key={location.pathname}
        className="flex-1 animate-[var(--animate-page-enter)]"
      >
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
