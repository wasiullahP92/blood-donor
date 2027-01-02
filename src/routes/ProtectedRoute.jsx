import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

/**
 * ProtectedRoute guards admin routes so only authorized administrators can access them.
 */
export function ProtectedRoute() {
  const { isAuthenticated, isAdmin, authLoading } = useAppContext();
  const location = useLocation();

  if (authLoading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16">
        <div className="h-48 animate-pulse rounded-2xl border border-[#E5E7EB] bg-white" />
      </div>
    );
  }

  if (!isAuthenticated || !isAdmin) {
    return <Navigate to="/admin/login" state={{ from: location.pathname }} replace />;
  }

  return <Outlet />;
}

/**
 * ProtectedUserRoute guards authenticated user pages (such as /profile).
 */
export function ProtectedUserRoute() {
  const { isAuthenticated, authLoading } = useAppContext();
  const location = useLocation();

  if (authLoading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16">
        <div className="h-48 animate-pulse rounded-2xl bg-white border border-[#E5E7EB]" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return <Outlet />;
}
