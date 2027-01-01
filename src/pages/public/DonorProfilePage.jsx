import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Calendar,
  Camera,
  CheckCircle2,
  Edit3,
  EyeOff,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Phone,
  Save,
  ShieldCheck,
  Trash2,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import {
  Badge,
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
import { useLanguage } from '../../context/LanguageContext';
import { BLOOD_GROUPS } from '../../data/mockDonors';
import { updateDonorProfile } from '../../services/donorService';
import { evaluateSmartAvailability, PAKISTANI_CITIES } from '../../utils/donorUtils';

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export function DonorProfilePage() {
  const { user, logout, updateUserAccount, currentDonor, updateDonor } = useAppContext();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    full_name: '',
    blood_group: '',
    city: '',
    area_hospital: '',
    phone: '',
    email: '',
    last_donated: '',
    availability: true,
    profile_image: '',
    bio: '',
    contact_consent: true,
  });

  useEffect(() => {
    if (currentDonor) {
      setForm({
        full_name: currentDonor.full_name || '',
        blood_group: currentDonor.blood_group || '',
        city: currentDonor.city || '',
        area_hospital: currentDonor.area_hospital || '',
        phone: currentDonor.phone || '',
        email: currentDonor.email || '',
        last_donated: /^\d{4}-\d{2}-\d{2}/.test(currentDonor.last_donated || '')
          ? currentDonor.last_donated.slice(0, 10)
          : '',
        availability: Boolean(currentDonor.availability),
        profile_image: currentDonor.profile_image || '',
        bio: currentDonor.bio || '',
        contact_consent: Boolean(currentDonor.contact_consent),
      });
    }
  }, [currentDonor]);

  const handleLogout = async () => {
    await logout();
    navigate('/', { replace: true });
  };

  // Enforce ownership: donor can only edit their own profile
  const isOwner =
    currentDonor &&
    user &&
    (currentDonor.user_id === user.id ||
      currentDonor.email?.toLowerCase() === user.email?.toLowerCase());

  const handleToggleAvailability = async () => {
    if (!isOwner) return;
    setIsSaving(true);
    setStatusMessage('');
    try {
      const nextAvailability = !currentDonor.availability;
      await updateDonorProfile(currentDonor.id, { availability: nextAvailability });
      updateDonor(currentDonor.id, { availability: nextAvailability });
      setStatusMessage(
        nextAvailability
          ? 'Your status is now set to Available.'
          : 'Your status is now set to Unavailable.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleConsent = async () => {
    if (!isOwner) return;
    setIsSaving(true);
    setStatusMessage('');
    try {
      const nextConsent = !currentDonor.contact_consent;
      await updateDonorProfile(currentDonor.id, { contact_consent: nextConsent });
      updateDonor(currentDonor.id, { contact_consent: nextConsent });
      setStatusMessage(
        nextConsent
          ? 'Contact display consent enabled. Your contact details are visible to visitors.'
          : 'Consent withdrawn. Your phone number and email are now hidden from the public directory.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, profile_image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!isOwner) return;

    const nextErrors = {};
    if (!form.full_name.trim()) nextErrors.full_name = 'Full name is required.';
    if (!form.blood_group) nextErrors.blood_group = 'Blood group is required.';
    if (!form.city.trim()) nextErrors.city = 'City is required.';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Enter a valid phone number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsSaving(true);
    setStatusMessage('');
    try {
      const updates = {
        full_name: form.full_name.trim(),
        blood_group: form.blood_group,
        city: form.city.trim(),
        area_hospital: form.area_hospital.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        last_donated: form.last_donated || 'First-time donor',
        availability: form.availability,
        profile_image: form.profile_image,
        bio: form.bio.trim(),
        contact_consent: form.contact_consent,
      };
      await updateDonorProfile(currentDonor.id, updates);
      updateDonor(currentDonor.id, updates);
      updateUserAccount({ full_name: updates.full_name, email: updates.email });
      setIsEditing(false);
      setErrors({});
      setStatusMessage('Profile updated successfully.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-1.5">
          <Eyebrow>{t('navProfile')}</Eyebrow>
          <Heading as="h1" size="h2">
            {t('myProfileTitle')}
          </Heading>
          <Text variant="muted">{t('myProfileSubtitle')}</Text>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {isOwner && !isEditing && (
            <>
              <Button
                variant="outline"
                size="sm"
                loading={isSaving}
                onClick={handleToggleAvailability}
              >
                {currentDonor.availability
                  ? t('markUnavailableBtn')
                  : t('markAvailableBtn')}
              </Button>
              <Button size="sm" leftIcon={Edit3} onClick={() => setIsEditing(true)}>
                {t('editProfileBtn')}
              </Button>
            </>
          )}
          <Button variant="ghost" size="sm" leftIcon={LogOut} onClick={handleLogout}>
            {t('logoutBtn')}
          </Button>
        </div>
      </div>

      {/* Account Personal Information */}
      {user && (
        <Card className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FEF2F2] font-[var(--font-display)] text-sm font-bold text-[#DC2626]">
              {getInitials(user.full_name || user.email)}
            </span>
            <div>
              <p className="text-sm font-bold text-[#111827]">{user.full_name}</p>
              <p className="text-xs text-[#6B7280]">{user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="primary">{user.role}</Badge>
            {!currentDonor && (
              <Link to="/become-donor">
                <Button size="sm" leftIcon={UserPlus}>
                  Register as Donor
                </Button>
              </Link>
            )}
          </div>
        </Card>
      )}

      {statusMessage && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 animate-[var(--animate-fade-in)]"
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {statusMessage}
          </span>
          <button
            type="button"
            onClick={() => setStatusMessage('')}
            className="text-emerald-700 hover:text-emerald-900 cursor-pointer"
            aria-label="Dismiss notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {!currentDonor ? (
        <Card className="space-y-4 py-10 text-center">
          <Heading as="h2" size="h4">
            No donor listing linked to this account yet
          </Heading>
          <Text variant="muted" className="mx-auto max-w-md">
            Register as a voluntary blood donor to appear in the public directory and
            manage your availability here.
          </Text>
          <div>
            <Link to="/become-donor">
              <Button leftIcon={UserPlus}>Register as Donor</Button>
            </Link>
          </div>
        </Card>
      ) : isEditing ? (
        <Card>
          <form onSubmit={handleSaveProfile} noValidate className="space-y-5">
            <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-4">
              <Heading as="h2" size="h4">
                Edit Profile Details
              </Heading>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                leftIcon={X}
                onClick={() => {
                  setIsEditing(false);
                  setErrors({});
                }}
              >
                Cancel
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#F9FAFB] p-4">
              <div className="flex items-center gap-3">
                {form.profile_image ? (
                  <img
                    src={form.profile_image}
                    alt={form.full_name}
                    className="h-14 w-14 rounded-full object-cover border border-[#E5E7EB]"
                  />
                ) : (
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FEF2F2] font-[var(--font-display)] text-base font-bold text-[#DC2626]">
                    {getInitials(form.full_name)}
                  </div>
                )}
                <Text variant="caption">Update your optional profile picture</Text>
              </div>
              <div className="flex items-center gap-2">
                <label className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 text-xs font-semibold text-[#111827] hover:border-[#DC2626]/40">
                  <Camera className="h-3.5 w-3.5" />
                  Upload Photo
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
                    onClick={() => setForm((prev) => ({ ...prev, profile_image: '' }))}
                  >
                    Remove
                  </Button>
                )}
              </div>
            </div>

            <Input
              label="Full Name"
              leftIcon={User}
              value={form.full_name}
              onChange={(e) => setForm((p) => ({ ...p, full_name: e.target.value }))}
              error={errors.full_name}
              required
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Select
                label="Blood Group"
                options={BLOOD_GROUPS}
                value={form.blood_group}
                onChange={(e) => setForm((p) => ({ ...p, blood_group: e.target.value }))}
                error={errors.blood_group}
                required
              />
              <Select
                label="City"
                options={PAKISTANI_CITIES}
                leftIcon={MapPin}
                value={form.city}
                onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                error={errors.city}
                required
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Area / Nearby Hospital"
                placeholder="e.g. Lady Reading Hospital"
                value={form.area_hospital}
                onChange={(e) => setForm((p) => ({ ...p, area_hospital: e.target.value }))}
              />
              <Input
                label="Last Donated Date"
                type="date"
                value={form.last_donated}
                onChange={(e) => setForm((p) => ({ ...p, last_donated: e.target.value }))}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Phone Number"
                type="tel"
                leftIcon={Phone}
                value={form.phone}
                onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                error={errors.phone}
                required
              />
              <Input
                label="Email Address"
                type="email"
                leftIcon={Mail}
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                error={errors.email}
                required
              />
            </div>

            <Textarea
              label="Bio / Notes"
              rows={3}
              value={form.bio}
              onChange={(e) => setForm((p) => ({ ...p, bio: e.target.value }))}
            />

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="flex items-center gap-2.5 rounded-xl bg-[#F9FAFB] p-3.5 text-sm font-medium text-[#111827] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.availability}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, availability: e.target.checked }))
                  }
                  className="h-4 w-4 rounded accent-[#DC2626]"
                />
                Available to donate
              </label>

              <label className="flex items-center gap-2.5 rounded-xl bg-[#F9FAFB] p-3.5 text-sm font-medium text-[#111827] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.contact_consent}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, contact_consent: e.target.checked }))
                  }
                  className="h-4 w-4 rounded accent-[#DC2626]"
                />
                Show contact details publicly
              </label>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Button type="submit" loading={isSaving} leftIcon={Save}>
                Save Changes
              </Button>
            </div>
          </form>
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Profile Card */}
          <Card className="space-y-6 lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                {currentDonor.profile_image ? (
                  <img
                    src={currentDonor.profile_image}
                    alt={currentDonor.full_name}
                    className="h-18 w-18 rounded-full object-cover border border-[#E5E7EB]"
                  />
                ) : (
                  <div className="flex h-18 w-18 items-center justify-center rounded-full bg-[#FEF2F2] font-[var(--font-display)] text-xl font-extrabold text-[#DC2626] border border-[#DC2626]/15">
                    {getInitials(currentDonor.full_name)}
                  </div>
                )}

                <div>
                  <div className="flex items-center gap-2">
                    <Heading as="h2" size="h3">
                      {currentDonor.full_name}
                    </Heading>
                    {currentDonor.verified && (
                      <CheckCircle2 className="h-5 w-5 text-[#DC2626]" title="Verified" />
                    )}
                  </div>
                  <Text variant="muted" className="mt-0.5 flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[#6B7280]" />
                    {currentDonor.city}
                  </Text>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Badge variant="solid" className="px-3 py-1 text-sm font-bold">
                  {currentDonor.blood_group}
                </Badge>
                <Badge
                  variant={
                    evaluateSmartAvailability(currentDonor).canDonate
                      ? 'success'
                      : evaluateSmartAvailability(currentDonor).availableAfterLabel
                        ? 'warning'
                        : 'neutral'
                  }
                  dot
                >
                  {evaluateSmartAvailability(currentDonor).canDonate
                    ? 'Available'
                    : evaluateSmartAvailability(currentDonor).availableAfterLabel
                      ? `Available after ${
                          evaluateSmartAvailability(currentDonor).availableAfterLabel
                        }`
                      : 'Unavailable'}
                </Badge>
              </div>
            </div>

            {currentDonor.bio && (
              <div className="rounded-xl bg-[#F9FAFB] p-4">
                <Text variant="muted">{currentDonor.bio}</Text>
              </div>
            )}

            {/* Contact Details Section (Consent-Gated) */}
            <div className="space-y-3 border-t border-[#E5E7EB] pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Heading as="h3" size="h4">
                  Contact Information
                </Heading>
                <Badge variant={currentDonor.contact_consent ? 'success' : 'neutral'} dot>
                  {currentDonor.contact_consent ? 'Publicly Visible' : 'Hidden (Private)'}
                </Badge>
              </div>

              {currentDonor.contact_consent ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="flex items-center gap-3 rounded-xl bg-[#F9FAFB] p-3.5">
                    <Phone className="h-4 w-4 text-[#DC2626]" />
                    <div>
                      <p className="text-xs text-[#6B7280]">Phone</p>
                      <p className="text-sm font-semibold text-[#111827]">
                        {currentDonor.phone}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-[#F9FAFB] p-3.5">
                    <Mail className="h-4 w-4 text-[#DC2626]" />
                    <div className="min-w-0">
                      <p className="text-xs text-[#6B7280]">Email</p>
                      <p className="truncate text-sm font-semibold text-[#111827]">
                        {currentDonor.email || 'Not provided'}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-3 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4 text-sm text-[#6B7280]">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#6B7280]" />
                  <span>
                    Contact details are hidden because consent has been withdrawn. Visitors
                    cannot see your phone number or email.
                  </span>
                </div>
              )}

              {isOwner && (
                <div className="pt-1">
                  <Button
                    size="sm"
                    variant={currentDonor.contact_consent ? 'outline' : 'secondary'}
                    leftIcon={currentDonor.contact_consent ? EyeOff : ShieldCheck}
                    loading={isSaving}
                    onClick={handleToggleConsent}
                  >
                    {currentDonor.contact_consent
                      ? 'Withdraw Contact Consent'
                      : 'Enable Contact Consent'}
                  </Button>
                </div>
              )}
            </div>
          </Card>

          {/* Registration Info Sidebar */}
          <Card variant="flat" className="space-y-4 h-fit">
            <Heading as="h3" size="h4">
              Registration Info
            </Heading>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2.5">
                <span className="text-[#6B7280]">Donor ID</span>
                <span className="font-mono text-xs font-semibold text-[#111827]">
                  {currentDonor.id}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2.5">
                <span className="flex items-center gap-1.5 text-[#6B7280]">
                  <Calendar className="h-3.5 w-3.5" />
                  Registered
                </span>
                <span className="font-semibold text-[#111827]">
                  {currentDonor.created_at?.split('T')[0]}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2.5">
                <span className="text-[#6B7280]">Last Donated</span>
                <span className="font-semibold text-[#111827]">
                  {currentDonor.last_donated || 'First-time donor'}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2.5">
                <span className="text-[#6B7280]">Total Donations</span>
                <span className="font-semibold text-[#111827]">
                  {currentDonor.donations_count ?? 0}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#6B7280]">Verification</span>
                <Badge variant={currentDonor.verified ? 'success' : 'warning'}>
                  {currentDonor.verified ? 'Verified' : 'Pending'}
                </Badge>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
