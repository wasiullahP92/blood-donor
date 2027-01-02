import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { Button, Card, Eyebrow, Heading, Input, Text } from '../../components/common';
import { useAppContext } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import { isSupabaseConfigured } from '../../lib/supabaseClient';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LoginPage({ isAdminLogin = false }) {
  const { signIn, sendPasswordReset, isAuthenticated, isAdmin, user, logout } = useAppContext();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const adminFlow = isAdminLogin || location.state?.from?.startsWith('/admin');
  const redirectTo = location.state?.from || (adminFlow ? '/admin' : '/profile');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);

  // Forgot password state
  const [forgotMode, setForgotMode] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');

    const nextErrors = {};
    if (!email.trim() || !EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!password || password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setLoading(true);
    try {
      const signedInUser = await signIn({ email: email.trim(), password });
      const defaultDest =
        signedInUser?.role === 'Admin' || signedInUser?.role === 'Super Admin'
          ? '/admin'
          : '/profile';
      navigate(location.state?.from || defaultDest, { replace: true });
    } catch (err) {
      const msg = err.message || 'Unable to sign in. Please check your credentials.';
      if (isSupabaseConfigured && msg.toLowerCase().includes('invalid login credentials')) {
        setAuthError(
          'Invalid email or password. If you have not signed up yet, click "Create an account" below first.'
        );
      } else {
        setAuthError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setAuthError('');

    if (!resetEmail.trim() || !EMAIL_REGEX.test(resetEmail.trim())) {
      setErrors({ resetEmail: 'Please enter a valid email address.' });
      return;
    }

    setLoading(true);
    try {
      await sendPasswordReset(resetEmail.trim());
      setResetSent(true);
      setErrors({});
    } catch (err) {
      setAuthError(err.message || 'Could not send password reset email.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <div className="mb-8 space-y-2 text-center">
        <Eyebrow>{adminFlow ? 'Admin Console' : 'Account Access'}</Eyebrow>
        <Heading as="h1" size="h2">
          {forgotMode
            ? 'Reset your password'
            : adminFlow
              ? 'Admin Dashboard Login'
              : t('loginTitle')}
        </Heading>
        <Text variant="muted">
          {forgotMode
            ? 'Enter your email address and we will send you a password reset link.'
            : adminFlow
              ? 'Sign in with an authorized Admin or Super Admin account to open /admin.'
              : t('loginSubtitle')}
        </Text>
      </div>

      {adminFlow && isAuthenticated && !isAdmin && (
        <div
          role="alert"
          className="mb-5 space-y-2 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-900"
        >
          <p className="font-semibold">
            Signed in as {user?.email} (role: {user?.role || 'donor'}), which does not have Admin access yet.
          </p>
          <p>
            Run the Admin Role SQL in Supabase Dashboard → SQL Editor to grant <code>Super Admin</code> to this account, then refresh, or sign out to switch accounts.
          </p>
          <Button type="button" size="sm" variant="outline" onClick={logout}>
            Sign out
          </Button>
        </div>
      )}

      <Card>
        {forgotMode ? (
          resetSent ? (
            <div className="space-y-4 py-4 text-center">
              <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-600" />
              <Heading as="h2" size="h4">
                Reset link sent
              </Heading>
              <Text variant="muted">
                Check <strong>{resetEmail}</strong> for instructions to reset your
                password.
              </Text>
              <Button
                fullWidth
                variant="outline"
                leftIcon={ArrowLeft}
                onClick={() => {
                  setForgotMode(false);
                  setResetSent(false);
                }}
              >
                Back to Login
              </Button>
            </div>
          ) : (
            <form onSubmit={handleForgotPassword} noValidate className="space-y-4">
              {authError && (
                <div className="rounded-xl border border-[#DC2626]/30 bg-[#FEF2F2] p-3 text-sm text-[#DC2626]">
                  {authError}
                </div>
              )}

              <Input
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                leftIcon={Mail}
                value={resetEmail}
                onChange={(e) => {
                  setResetEmail(e.target.value);
                  setErrors({});
                }}
                error={errors.resetEmail}
                required
              />

              <Button type="submit" size="lg" fullWidth loading={loading}>
                Send Reset Link
              </Button>

              <Button
                type="button"
                variant="ghost"
                fullWidth
                leftIcon={ArrowLeft}
                onClick={() => {
                  setForgotMode(false);
                  setErrors({});
                  setAuthError('');
                }}
              >
                Back to Login
              </Button>
            </form>
          )
        ) : (
          <form onSubmit={handleLogin} noValidate className="space-y-4">
            {authError && (
              <div
                role="alert"
                className="rounded-xl border border-[#DC2626]/30 bg-[#FEF2F2] p-3 text-sm font-medium text-[#DC2626]"
              >
                {authError}
              </div>
            )}

            <Input
              label={t('emailLabel')}
              type="email"
              placeholder="you@example.com"
              leftIcon={Mail}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors((p) => ({ ...p, email: '' }));
              }}
              error={errors.email}
              required
            />

            <div className="space-y-1.5">
              <div className="relative">
                <Input
                  label={t('passwordLabel')}
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  leftIcon={Lock}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrors((p) => ({ ...p, password: '' }));
                  }}
                  error={errors.password}
                  className="pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-[38px] text-[#6B7280] hover:text-[#111827] cursor-pointer"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setForgotMode(true);
                    setResetEmail(email);
                    setErrors({});
                    setAuthError('');
                  }}
                  className="text-xs font-semibold text-[#DC2626] hover:underline cursor-pointer"
                >
                  {t('forgotPassword')}
                </button>
              </div>
            </div>

            <Button type="submit" size="lg" fullWidth loading={loading}>
              {loading ? t('signingInBtn') : t('loginBtn')}
            </Button>

            <div className="border-t border-[#E5E7EB] pt-4 text-center text-sm text-[#6B7280]">
              {t('noAccountText')}{' '}
              <Link
                to="/register"
                className="font-semibold text-[#DC2626] hover:underline"
              >
                {t('createAccountLink')}
              </Link>
            </div>

            {!isSupabaseConfigured && (
              <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3.5 text-xs text-[#6B7280] space-y-1">
                <p className="font-semibold text-[#111827]">
                  Demo Authentication (LocalStorage)
                </p>
                <p>
                  LocalStorage auth is for frontend demonstration only and is not secure
                  for production.
                </p>
                <p>
                  <strong>Super Admin:</strong> admin@lifedrop.org / Admin@123
                </p>
                <p>
                  <strong>Donor:</strong> aarav.sharma@example.com / Donor@123
                </p>
              </div>
            )}
          </form>
        )}
      </Card>
    </div>
  );
}
