import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { AdminLayout } from '../layouts/AdminLayout';
import { PublicLayout } from '../layouts/PublicLayout';
import { AdminActivityLogsPage } from '../pages/admin/AdminActivityLogsPage';
import { AdminAddDonorPage } from '../pages/admin/AdminAddDonorPage';
import { AdminBloodGroupsPage } from '../pages/admin/AdminBloodGroupsPage';
import { AdminCitiesPage } from '../pages/admin/AdminCitiesPage';
import { AdminDashboardPage } from '../pages/admin/AdminDashboardPage';
import { AdminDonorsPage } from '../pages/admin/AdminDonorsPage';
import { AdminSettingsPage } from '../pages/admin/AdminSettingsPage';
import { AdminUsersPage } from '../pages/admin/AdminUsersPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { AboutPage } from '../pages/public/AboutPage';
import { BecomeDonorPage } from '../pages/public/BecomeDonorPage';
import { DonorProfilePage } from '../pages/public/DonorProfilePage';
import { DonorsPage } from '../pages/public/DonorsPage';
import { HomePage } from '../pages/public/HomePage';
import { LoginPage } from '../pages/public/LoginPage';
import { PrivacyPage } from '../pages/public/PrivacyPage';
import { RegisterPage } from '../pages/public/RegisterPage';
import { TermsPage } from '../pages/public/TermsPage';
import { UrgentRequestsPage } from '../pages/public/UrgentRequestsPage';
import { ProtectedRoute, ProtectedUserRoute } from './ProtectedRoute';

export function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/donors" element={<DonorsPage />} />
        <Route path="/requests" element={<UrgentRequestsPage />} />
        <Route path="/become-donor" element={<BecomeDonorPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin/login" element={<LoginPage isAdminLogin />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected User Routes */}
        <Route element={<ProtectedUserRoute />}>
          <Route path="/profile" element={<DonorProfilePage />} />
        </Route>
      </Route>

      {/* Admin Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="donors" element={<AdminDonorsPage />} />
          <Route path="add-donor" element={<AdminAddDonorPage />} />
          <Route path="blood-groups" element={<AdminBloodGroupsPage />} />
          <Route path="cities" element={<AdminCitiesPage />} />
          <Route path="users" element={<AdminUsersPage />} />
          <Route path="activity-logs" element={<AdminActivityLogsPage />} />
          <Route path="settings" element={<AdminSettingsPage />} />
        </Route>
      </Route>

      {/* Fallback */}
      <Route element={<PublicLayout />}>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
