import React from 'react';
import { Outlet } from 'react-router-dom';
import { Footer } from '../components/layout/Footer';
import { Navbar } from '../components/layout/Navbar';

/**
 * PublicLayout wraps all public-facing pages with the Navbar and Footer.
 */
export function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8F9FB]">
      <Navbar />
      <main className="flex-1 animate-[var(--animate-fade-in)]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
