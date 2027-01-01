import React, { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { EmergencyModal } from '../components/common/EmergencyModal';
import { Footer } from '../components/layout/Footer';
import { MobileBottomNav } from '../components/layout/MobileBottomNav';
import { Navbar } from '../components/layout/Navbar';

/**
 * PublicLayout wraps all public-facing pages with the Navbar, Footer,
 * mobile bottom navigation, Emergency Mode modal, and scroll-to-top on route change.
 */
export function PublicLayout() {
  const location = useLocation();
  const [emergencyOpen, setEmergencyOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname, location.search]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F9FAFB] pb-20 lg:pb-0">
      <Navbar />
      <main
        key={location.pathname}
        className="flex-1 animate-[var(--animate-page-enter)]"
      >
        <Outlet context={{ openEmergency: () => setEmergencyOpen(true) }} />
      </main>
      <Footer />
      <MobileBottomNav onOpenEmergency={() => setEmergencyOpen(true)} />
      <EmergencyModal
        isOpen={emergencyOpen}
        onClose={() => setEmergencyOpen(false)}
      />
    </div>
  );
}
