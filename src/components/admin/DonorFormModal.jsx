import React, { useEffect, useState } from 'react';
import { Camera, Mail, MapPin, Phone, Trash2, User, UserCheck, X } from 'lucide-react';
import { Button, Card, Heading, Input, Select, Text, Textarea } from '../common';
import { BLOOD_GROUPS } from '../../data/mockDonors';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[\d\s()-]{7,20}$/;

const EMPTY_FORM = {
  full_name: '',
  blood_group: '',
  city: '',
  phone: '',
  email: '',
  availability: true,
  verified: true,
  contact_consent: true,
  profile_image: '',
  bio: '',
};

/**
 * Reusable modal form for adding or editing a donor record in the admin dashboard.
 */
export function DonorFormModal({
  isOpen,
  mode = 'add',
  initialDonor = null,
  onClose,
  onSubmit,
  isSaving = false,
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!isOpen) return;

    if (mode === 'edit' && initialDonor) {
      setForm({
        full_name: initialDonor.full_name || '',
        blood_group: initialDonor.blood_group || '',
        city: initialDonor.city || '',
        phone: initialDonor.phone || '',
        email: initialDonor.email || '',
        availability: Boolean(initialDonor.availability),
        verified: Boolean(initialDonor.verified),
        contact_consent: Boolean(initialDonor.contact_consent),
        profile_image: initialDonor.profile_image || '',
        bio: initialDonor.bio || '',
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [isOpen, mode, initialDonor]);

  if (!isOpen) return null;

  const validate = () => {
    const nextErrors = {};
    if (!form.full_name.trim() || form.full_name.trim().length < 2) {
      nextErrors.full_name = 'Full name must be at least 2 characters.';
    }
    if (!form.blood_group) {
      nextErrors.blood_group = 'Please select a blood group.';
    }
    if (!form.city.trim()) {
      nextErrors.city = 'City is required.';
    }
    if (
      !form.phone.trim() ||
      !PHONE_REGEX.test(form.phone.trim()) ||
      form.phone.replace(/\D/g, '').length < 7
    ) {
      nextErrors.phone = 'Enter a valid phone number (at least 7 digits).';
    }
    if (!form.email.trim() || !EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    return nextErrors;
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => setForm((p) => ({ ...p, profile_image: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    await onSubmit({
      full_name: form.full_name.trim(),
      blood_group: form.blood_group,
      city: form.city.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      availability: form.availability,
      verified: form.verified,
      contact_consent: form.contact_consent,
      profile_image: form.profile_image,
      bio: form.bio.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/45 p-4 backdrop-blur-xs animate-[var(--animate-fade-in)]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="donor-form-modal-title"
    >
      <Card className="max-h-[90vh] w-full max-w-2xl overflow-y-auto">
        <div className="mb-5 flex items-center justify-between border-b border-[#E5E7EB] pb-4">
          <div>
            <Heading as="h2" size="h4" id="donor-form-modal-title">
              {mode === 'edit' ? 'Edit Donor Record' : 'Add New Donor'}
            </Heading>
            <Text variant="caption">
              {mode === 'edit'
                ? 'Update donor details, availability, and consent preferences.'
                : 'Register a new donor directly into the LifeDrop directory.'}
            </Text>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] cursor-pointer"
            aria-label="Close donor form"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#F9FAFB] p-3.5">
            <div className="flex items-center gap-3">
              {form.profile_image ? (
                <img
                  src={form.profile_image}
                  alt="Donor avatar"
                  className="h-12 w-12 rounded-full object-cover border border-[#E5E7EB]"
                />
              ) : (
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FEF2F2] text-[#DC2626]">
                  <Camera className="h-5 w-5" />
                </span>
              )}
              <div>
                <p className="text-xs font-semibold text-[#111827]">
                  Profile Picture (Optional)
                </p>
                <p className="text-[11px] text-[#6B7280]">PNG or JPG image</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <label className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 text-xs font-semibold text-[#111827] hover:border-[#DC2626]/40">
                <Camera className="h-3.5 w-3.5" />
                Upload
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />
              </label>
              {form.profile_image && (
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  leftIcon={Trash2}
                  onClick={() => setForm((p) => ({ ...p, profile_image: '' }))}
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
            value={form.full_name}
            onChange={(e) => {
              setForm((p) => ({ ...p, full_name: e.target.value }));
              setErrors((p) => ({ ...p, full_name: '' }));
            }}
            error={errors.full_name}
            required
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Select
              label="Blood Group"
              options={BLOOD_GROUPS}
              value={form.blood_group}
              onChange={(e) => {
                setForm((p) => ({ ...p, blood_group: e.target.value }));
                setErrors((p) => ({ ...p, blood_group: '' }));
              }}
              error={errors.blood_group}
              required
            />
            <Input
              label="City"
              placeholder="e.g. Austin, TX"
              leftIcon={MapPin}
              value={form.city}
              onChange={(e) => {
                setForm((p) => ({ ...p, city: e.target.value }));
                setErrors((p) => ({ ...p, city: '' }));
              }}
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
              onChange={(e) => {
                setForm((p) => ({ ...p, phone: e.target.value }));
                setErrors((p) => ({ ...p, phone: '' }));
              }}
              error={errors.phone}
              required
            />
            <Input
              label="Email Address"
              type="email"
              placeholder="donor@example.com"
              leftIcon={Mail}
              value={form.email}
              onChange={(e) => {
                setForm((p) => ({ ...p, email: e.target.value }));
                setErrors((p) => ({ ...p, email: '' }));
              }}
              error={errors.email}
              required
            />
          </div>

          <Select
            label="Availability Status"
            placeholder=""
            leftIcon={UserCheck}
            options={[
              { value: 'available', label: 'Available' },
              { value: 'unavailable', label: 'Unavailable' },
            ]}
            value={form.availability ? 'available' : 'unavailable'}
            onChange={(e) =>
              setForm((p) => ({ ...p, availability: e.target.value === 'available' }))
            }
          />

          <Textarea
            label="Notes / Bio (Optional)"
            rows={2}
            value={form.bio}
            onChange={(e) => setForm((p) => ({ ...p, bio: e.target.value }))}
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="flex items-center gap-2 rounded-xl bg-[#F9FAFB] p-3 text-xs font-medium text-[#111827] cursor-pointer">
              <input
                type="checkbox"
                checked={form.verified}
                onChange={(e) => setForm((p) => ({ ...p, verified: e.target.checked }))}
                className="h-4 w-4 accent-[#DC2626]"
              />
              Verified Donor Profile
            </label>
            <label className="flex items-center gap-2 rounded-xl bg-[#F9FAFB] p-3 text-xs font-medium text-[#111827] cursor-pointer">
              <input
                type="checkbox"
                checked={form.contact_consent}
                onChange={(e) =>
                  setForm((p) => ({ ...p, contact_consent: e.target.checked }))
                }
                className="h-4 w-4 accent-[#DC2626]"
              />
              Public Contact Consent
            </label>
          </div>

          <div className="flex justify-end gap-2.5 border-t border-[#E5E7EB] pt-4">
            <Button type="button" variant="outline" onClick={onClose} disabled={isSaving}>
              Cancel
            </Button>
            <Button type="submit" loading={isSaving}>
              {mode === 'edit' ? 'Save Changes' : 'Add Donor'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
