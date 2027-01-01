import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Droplet,
  Eye,
  EyeOff,
  Lock,
  Mail,
  MapPin,
  Phone,
  User,
  UserCheck,
} from 'lucide-react';
import { Button, Card, Eyebrow, Heading, Input, Select, Text } from '../../components/common';
import { useAppContext } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import { BLOOD_GROUPS } from '../../data/mockDonors';
import { createDonor } from '../../services/donorService';
import { PAKISTANI_CITIES } from '../../utils/donorUtils';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[\d\s()-]{7,20}$/;

const ELIGIBILITY_ITEMS = [
  { title: 'Age 18–65 Years', detail: 'Healthy adults within eligible donor age.' },
  { title: 'Weight 50 kg+', detail: 'Minimum body weight for safe donation.' },
  { title: '3-Month Gap', detail: 'No whole-blood donation in the last 90 days.' },
  { title: 'Healthy & Infection-Free', detail: 'No recent fever, flu, or infection.' },
];

export function RegisterPage() {
  const { registerUser, addDonor } = useAppContext();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [createdUser, setCreatedUser] = useState(null);

  // Step 1: Account form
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

  // Step 2: Donor Profile form
  const [donorForm, setDonorForm] = useState({
    bloodGroup: 'O+',
    city: 'Peshawar',
    areaHospital: '',
    phone: '',
    available: true,
    lastDonated: '',
    contactConsent: true,
  });
  const [donorErrors, setDonorErrors] = useState({});
  const [savingDonor, setSavingDonor] = useState(false);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleStep1Submit = async (e) => {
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
    if (!form.confirmPassword.trim()) {
      nextErrors.confirmPassword = 'Please confirm your password.';
    } else if (form.confirmPassword !== form.password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setLoading(true);
    try {
      const userObj = await registerUser({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      setCreatedUser(userObj);
      setStep(2);
    } catch (err) {
      setAuthError(err.message || 'Unable to create account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleStep2Submit = async (e) => {
    e.preventDefault();
    setAuthError('');

    const nextErr = {};
    if (!donorForm.bloodGroup) nextErr.bloodGroup = 'Please select your blood group.';
    if (!donorForm.city) nextErr.city = 'Please select your city.';
    if (
      !donorForm.phone.trim() ||
      !PHONE_REGEX.test(donorForm.phone.trim()) ||
      donorForm.phone.replace(/\D/g, '').length < 7
    ) {
      nextErr.phone = 'Enter a valid phone / WhatsApp number (at least 7 digits).';
    }

    if (Object.keys(nextErr).length > 0) {
      setDonorErrors(nextErr);
      return;
    }

    setSavingDonor(true);
    try {
      const payload = {
        user_id: createdUser?.id || null,
        full_name: form.fullName.trim(),
        blood_group: donorForm.bloodGroup,
        city: donorForm.city,
        area_hospital: donorForm.areaHospital.trim(),
        phone: donorForm.phone.trim(),
        email: form.email.trim(),
        availability: donorForm.available,
        last_donated: donorForm.lastDonated || 'First-time donor',
        profile_image: '',
        contact_consent: donorForm.contactConsent,
      };
      const saved = await createDonor(payload);
      addDonor(saved);
      navigate('/profile', { replace: true });
    } catch (err) {
      setAuthError(err.message || 'Could not save donor profile. Please try again.');
    } finally {
      setSavingDonor(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-12 sm:px-6">
      <div className="mb-8 space-y-2 text-center">
        <Eyebrow>Step {step} of 2</Eyebrow>
        <Heading as="h1" size="h2">
          {step === 1 ? t('registerTitle') : 'Complete Donor Profile'}
        </Heading>
        <Text variant="muted">
          {step === 1
            ? t('registerSubtitle')
            : 'Add your blood group, city, and WhatsApp/phone to appear in the directory.'}
        </Text>

        {/* 2-Step Progress Bar */}
        <div className="mx-auto grid max-w-xs grid-cols-2 gap-2 pt-2">
          <div className="h-1.5 rounded-full bg-[#DC2626]" />
          <div
            className={`h-1.5 rounded-full transition-colors ${
              step === 2 ? 'bg-[#DC2626]' : 'bg-[#E5E7EB]'
            }`}
          />
        </div>
      </div>

      {step === 2 && (
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {ELIGIBILITY_ITEMS.map((item) => (
            <Card key={item.title} variant="flat" padding="p-3" className="space-y-1">
              <p className="text-xs font-bold text-[#DC2626]">{item.title}</p>
              <p className="text-[11px] leading-snug text-[#6B7280]">{item.detail}</p>
            </Card>
          ))}
        </div>
      )}

      <Card>
        {step === 1 ? (
          <form onSubmit={handleStep1Submit} noValidate className="space-y-4">
            {authError && (
              <div
                role="alert"
                className="rounded-xl border border-[#DC2626]/30 bg-[#FEF2F2] p-3 text-sm font-medium text-[#DC2626]"
              >
                {authError}
              </div>
            )}

            <Input
              label={t('fullNameLabel')}
              placeholder="e.g. Muhammad Ahmed"
              leftIcon={User}
              value={form.fullName}
              onChange={handleChange('fullName')}
              error={errors.fullName}
              required
            />

            <Input
              label={t('emailLabel')}
              type="email"
              placeholder="ahmed@example.com"
              leftIcon={Mail}
              value={form.email}
              onChange={handleChange('email')}
              error={errors.email}
              required
            />

            <div className="relative">
              <Input
                label={t('passwordLabel')}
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
                className="absolute right-3 top-[38px] text-[#6B7280] hover:text-[#111827] cursor-pointer"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            <Input
              label={t('confirmPasswordLabel')}
              type={showPassword ? 'text' : 'password'}
              placeholder="Re-enter your password"
              leftIcon={Lock}
              value={form.confirmPassword}
              onChange={handleChange('confirmPassword')}
              error={errors.confirmPassword}
              required
            />

            <Button type="submit" size="lg" fullWidth loading={loading}>
              {loading ? 'Creating Account...' : 'Continue to Step 2'}
            </Button>

            <div className="border-t border-[#E5E7EB] pt-4 text-center text-sm text-[#6B7280]">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-[#DC2626] hover:underline">
                Sign in
              </Link>
            </div>
          </form>
        ) : (
          <form onSubmit={handleStep2Submit} noValidate className="space-y-5">
            {authError && (
              <div
                role="alert"
                className="rounded-xl border border-[#DC2626]/30 bg-[#FEF2F2] p-3 text-sm font-medium text-[#DC2626]"
              >
                {authError}
              </div>
            )}

            <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-medium text-emerald-800">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>Account created for {form.email}. Complete your donor listing below:</span>
            </div>

            <div className="space-y-1.5">
              <span className="block text-sm font-medium text-[#111827]">
                Blood Group <span className="text-[#DC2626]">*</span>
              </span>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
                {BLOOD_GROUPS.map((group) => (
                  <button
                    key={group}
                    type="button"
                    onClick={() => {
                      setDonorForm((p) => ({ ...p, bloodGroup: group }));
                      setDonorErrors((p) => ({ ...p, bloodGroup: '' }));
                    }}
                    className={`h-10 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      donorForm.bloodGroup === group
                        ? 'border-[#DC2626] bg-[#DC2626] text-white shadow-xs'
                        : 'border-[#E5E7EB] bg-[#F9FAFB] text-[#111827] hover:border-[#DC2626]/40'
                    }`}
                  >
                    {group}
                  </button>
                ))}
              </div>
              {donorErrors.bloodGroup && (
                <p className="text-xs font-medium text-[#DC2626]">{donorErrors.bloodGroup}</p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Select
                label="City"
                options={PAKISTANI_CITIES}
                leftIcon={MapPin}
                value={donorForm.city}
                onChange={(e) => {
                  setDonorForm((p) => ({ ...p, city: e.target.value }));
                  setDonorErrors((p) => ({ ...p, city: '' }));
                }}
                error={donorErrors.city}
                required
              />
              <Input
                label="Area / Nearby Hospital (Optional)"
                placeholder="e.g. Lady Reading Hospital"
                value={donorForm.areaHospital}
                onChange={(e) =>
                  setDonorForm((p) => ({ ...p, areaHospital: e.target.value }))
                }
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Phone / WhatsApp Number"
                type="tel"
                placeholder="+92 300 5550148"
                leftIcon={Phone}
                value={donorForm.phone}
                onChange={(e) => {
                  setDonorForm((p) => ({ ...p, phone: e.target.value }));
                  setDonorErrors((p) => ({ ...p, phone: '' }));
                }}
                error={donorErrors.phone}
                required
              />
              <Input
                label="Last Donated Date (Optional)"
                type="date"
                value={donorForm.lastDonated}
                onChange={(e) =>
                  setDonorForm((p) => ({ ...p, lastDonated: e.target.value }))
                }
              />
            </div>

            <label className="flex items-center gap-2.5 rounded-xl bg-[#F9FAFB] p-3.5 text-sm font-medium text-[#111827] cursor-pointer">
              <input
                type="checkbox"
                checked={donorForm.available}
                onChange={(e) =>
                  setDonorForm((p) => ({ ...p, available: e.target.checked }))
                }
                className="h-4 w-4 accent-[#DC2626]"
              />
              <UserCheck className="h-4 w-4 text-[#DC2626]" />
              I am currently healthy and available to donate
            </label>

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
              <Button
                type="button"
                variant="ghost"
                onClick={() => navigate('/profile', { replace: true })}
              >
                Skip for now
              </Button>
              <Button type="submit" size="lg" loading={savingDonor} leftIcon={Droplet}>
                {savingDonor ? 'Saving Profile...' : 'Save Donor Profile'}
              </Button>
            </div>
          </form>
        )}
      </Card>
    </div>
  );
}
