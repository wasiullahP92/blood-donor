import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Camera,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Trash2,
  User,
  UserCheck,
} from 'lucide-react';
import {
  Button,
  Card,
  Eyebrow,
  Heading,
  Input,
  Select,
  Text,
  Textarea,
} from '../../components/common';
import { useAppContext } from '../../context/AppContext';
import { BLOOD_GROUPS } from '../../data/mockDonors';
import { createDonor } from '../../services/donorService';

const initialForm = {
  name: '',
  bloodGroup: '',
  city: '',
  phone: '',
  email: '',
  availability: 'available',
  avatarUrl: '',
  notes: '',
  contactConsent: true,
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[\d\s()-]{7,20}$/;

function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Full name is required.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Please enter at least 2 characters.';
  }

  if (!values.bloodGroup) {
    errors.bloodGroup = 'Please select your blood group.';
  }

  if (!values.city.trim()) {
    errors.city = 'City is required.';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Phone number is required.';
  } else if (!PHONE_REGEX.test(values.phone.trim()) || values.phone.replace(/\D/g, '').length < 7) {
    errors.phone = 'Enter a valid phone number (at least 7 digits).';
  }

  if (!values.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Enter a valid email address (e.g. name@example.com).';
  }

  return errors;
}

export function BecomeDonorPage() {
  const { addDonor, user } = useAppContext();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [toast, setToast] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdDonor, setCreatedDonor] = useState(null);

  const handleChange = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({ ...prev, avatarUrl: 'Please choose an image file.' }));
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, avatarUrl: 'Image must be smaller than 2 MB.' }));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, avatarUrl: reader.result }));
      setErrors((prev) => ({ ...prev, avatarUrl: '' }));
    };
    reader.readAsDataURL(file);
  };

  const handleReset = () => {
    setForm(initialForm);
    setErrors({});
    setSubmitError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        user_id: user?.id,
        full_name: form.name.trim(),
        blood_group: form.bloodGroup,
        city: form.city.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        availability: form.availability === 'available',
        profile_image: form.avatarUrl,
        bio: form.notes.trim(),
        contact_consent: form.contactConsent,
      };

      const savedDonor = await createDonor(payload);
      const created = addDonor(savedDonor);
      setCreatedDonor(created);
      setToast({
        type: 'success',
        message: 'Donor profile registered successfully!',
      });
      setForm(initialForm);
      setErrors({});
    } catch (err) {
      const message =
        err.message || 'Could not save your registration. Please try again.';
      setSubmitError(message);
      setToast({ type: 'error', message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
      {toast && (
        <div
          role="status"
          className={`fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium shadow-lg animate-[var(--animate-slide-up)] ${
            toast.type === 'error'
              ? 'border-[#D62839]/30 bg-[#FFF1F2] text-[#D62839]'
              : 'border-emerald-200 bg-emerald-50 text-emerald-800'
          }`}
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="ml-2 text-xs font-bold opacity-70 hover:opacity-100 cursor-pointer"
            aria-label="Dismiss toast"
          >
            ✕
          </button>
        </div>
      )}

      <div className="mb-8 space-y-2 text-center">
        <Eyebrow>Donor Registration</Eyebrow>
        <Heading as="h1" size="h2">
          Register as a Blood Donor
        </Heading>
        <Text variant="muted">
          Add your profile to the LifeDrop directory so people in your city can find
          compatible donors.
        </Text>
      </div>

      {createdDonor ? (
        <Card variant="tinted" className="space-y-5 py-10 text-center animate-[var(--animate-slide-up)]">
          <CheckCircle2 className="mx-auto h-12 w-12 text-[#D62839]" />
          <div className="space-y-1.5">
            <Heading as="h2" size="h3">
              Registration Successful!
            </Heading>
            <Text variant="muted" className="mx-auto max-w-md">
              Welcome, <strong>{createdDonor.full_name}</strong> ({createdDonor.blood_group}).
              Your donor profile has been added to the directory.
            </Text>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link to="/profile">
              <Button>View My Profile</Button>
            </Link>
            <Link to="/donors">
              <Button variant="outline">Browse Directory</Button>
            </Link>
            <Button variant="ghost" onClick={() => setCreatedDonor(null)}>
              Register Another
            </Button>
          </div>
        </Card>
      ) : (
        <Card>
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {submitError && (
              <div
                role="alert"
                className="rounded-xl border border-[#D62839]/30 bg-[#FFF1F2] p-3.5 text-sm font-medium text-[#D62839]"
              >
                {submitError}
              </div>
            )}

            {/* Optional Profile Picture */}
            <div className="flex flex-col gap-4 rounded-2xl border border-[#E5E7EB] bg-[#F8F9FB] p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                {form.avatarUrl ? (
                  <img
                    src={form.avatarUrl}
                    alt="Profile preview"
                    className="h-16 w-16 rounded-full object-cover border border-[#E5E7EB]"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF1F2] text-[#D62839] border border-[#D62839]/15">
                    <Camera className="h-6 w-6" />
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-[#202431]">
                    Profile Picture <span className="font-normal text-[#777777]">(Optional)</span>
                  </p>
                  <p className="text-xs text-[#777777]">
                    JPG or PNG up to 2 MB.
                  </p>
                  {errors.avatarUrl && (
                    <p className="mt-1 text-xs font-medium text-[#D62839]">
                      {errors.avatarUrl}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <label className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-xs font-semibold text-[#202431] transition-colors hover:border-[#D62839]/40 hover:bg-[#FFF1F2]/50">
                  <Camera className="h-3.5 w-3.5" />
                  <span>{form.avatarUrl ? 'Change' : 'Upload'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="hidden"
                  />
                </label>

                {form.avatarUrl && (
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    leftIcon={Trash2}
                    onClick={() => setForm((prev) => ({ ...prev, avatarUrl: '' }))}
                  >
                    Remove
                  </Button>
                )}
              </div>
            </div>

            <Input
              label="Full Name"
              placeholder="e.g. Jordan Taylor"
              leftIcon={User}
              value={form.name}
              onChange={handleChange('name')}
              error={errors.name}
              required
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Select
                label="Blood Group"
                placeholder="Select blood group"
                options={BLOOD_GROUPS}
                value={form.bloodGroup}
                onChange={handleChange('bloodGroup')}
                error={errors.bloodGroup}
                required
              />

              <Input
                label="City"
                placeholder="e.g. Austin, TX"
                leftIcon={MapPin}
                value={form.city}
                onChange={handleChange('city')}
                error={errors.city}
                required
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Phone Number"
                type="tel"
                placeholder="+1 (512) 555-0199"
                leftIcon={Phone}
                value={form.phone}
                onChange={handleChange('phone')}
                error={errors.phone}
                required
              />

              <Input
                label="Email Address"
                type="email"
                placeholder="jordan@example.com"
                leftIcon={Mail}
                value={form.email}
                onChange={handleChange('email')}
                error={errors.email}
                required
              />
            </div>

            <Select
              label="Availability Status"
              placeholder=""
              leftIcon={UserCheck}
              options={[
                { value: 'available', label: 'Available to Donate' },
                { value: 'unavailable', label: 'Currently Unavailable' },
              ]}
              value={form.availability}
              onChange={handleChange('availability')}
            />

            <Textarea
              label="Bio / Availability Notes (Optional)"
              placeholder="Preferred hours, neighborhood, or general notes..."
              rows={3}
              value={form.notes}
              onChange={handleChange('notes')}
            />

            {/* Consent Checkbox */}
            <label className="flex items-start gap-3 rounded-xl border border-[#E5E7EB] bg-[#F8F9FB] p-4 text-sm text-[#202431] cursor-pointer">
              <input
                type="checkbox"
                checked={form.contactConsent}
                onChange={handleChange('contactConsent')}
                className="mt-0.5 h-4 w-4 rounded border-[#E5E7EB] accent-[#D62839]"
              />
              <span>
                <strong className="block font-semibold">
                  Consent to display contact information publicly
                </strong>
                <span className="text-xs text-[#777777]">
                  Allow directory visitors to view your phone number and email. You can
                  withdraw this consent anytime from your Donor Profile.
                </span>
              </span>
            </label>

            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                size="lg"
                leftIcon={RotateCcw}
                onClick={handleReset}
                disabled={isSubmitting}
              >
                Reset
              </Button>
              <Button type="submit" size="lg" loading={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Registration'}
              </Button>
            </div>
          </form>
        </Card>
      )}
    </div>
  );
}
