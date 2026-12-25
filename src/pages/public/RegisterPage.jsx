import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, User } from 'lucide-react';
import { Button, Card, Eyebrow, Heading, Input, Text } from '../../components/common';
import { useAppContext } from '../../context/AppContext';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function RegisterPage() {
  const { registerUser } = useAppContext();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');

    const nextErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Full name must be at least 2 characters.';
    }
    if (!form.email.trim() || !EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.password || form.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }
    if (form.confirmPassword !== form.password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setLoading(true);
    try {
      await registerUser({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      navigate('/profile', { replace: true });
    } catch (err) {
      setAuthError(err.message || 'Unable to create account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <div className="mb-8 space-y-2 text-center">
        <Eyebrow>Create Account</Eyebrow>
        <Heading as="h1" size="h2">
          Join LifeDrop
        </Heading>
        <Text variant="muted">
          Create your account to manage your personal and donor profile.
        </Text>
      </div>

      <Card>
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {authError && (
            <div
              role="alert"
              className="rounded-xl border border-[#D62839]/30 bg-[#FFF1F2] p-3 text-sm font-medium text-[#D62839]"
            >
              {authError}
            </div>
          )}

          <Input
            label="Full Name"
            placeholder="e.g. Jordan Taylor"
            leftIcon={User}
            value={form.fullName}
            onChange={handleChange('fullName')}
            error={errors.fullName}
            required
          />

          <Input
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            leftIcon={Mail}
            value={form.email}
            onChange={handleChange('email')}
            error={errors.email}
            required
          />

          <div className="relative">
            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Minimum 6 characters"
              leftIcon={Lock}
              value={form.password}
              onChange={handleChange('password')}
              error={errors.password}
              className="pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-[38px] text-[#777777] hover:text-[#202431] cursor-pointer"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>

          <Input
            label="Confirm Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Re-enter your password"
            leftIcon={Lock}
            value={form.confirmPassword}
            onChange={handleChange('confirmPassword')}
            error={errors.confirmPassword}
            required
          />

          <Button type="submit" size="lg" fullWidth loading={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </Button>

          <div className="border-t border-[#E5E7EB] pt-4 text-center text-sm text-[#777777]">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-[#D62839] hover:underline">
              Sign in
            </Link>
          </div>
        </form>
      </Card>
    </div>
  );
}
