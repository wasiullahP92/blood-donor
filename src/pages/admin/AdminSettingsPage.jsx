import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  CheckCircle2,
  Lock,
  LogOut,
  Mail,
  Save,
  Shield,
  Sliders,
  User,
} from 'lucide-react';
import { Badge, Button, Card, Heading, Input, Text } from '../../components/common';
import { useAppContext } from '../../context/AppContext';
import { updateUserPassword } from '../../services/adminUserService';

export function AdminSettingsPage() {
  const { user, updateUserAccount, recordActivity, logout } = useAppContext();
  const navigate = useNavigate();

  // 1. Admin Profile Settings
  const [profileName, setProfileName] = useState(user?.full_name || 'Admin User');
  const [profileEmail, setProfileEmail] = useState(user?.email || 'admin@lifedrop.org');

  // 2. Change Password
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [passwordSaving, setPasswordSaving] = useState(false);

  // 3. Directory Settings
  const [directoryName, setDirectoryName] = useState('LifeDrop Blood Donor Directory');
  const [supportEmail, setSupportEmail] = useState('hello@lifedrop.org');
  const [requireConsent, setRequireConsent] = useState(true);

  // 4. Notification Preferences
  const [notifNewDonor, setNotifNewDonor] = useState(true);
  const [notifAvailability, setNotifAvailability] = useState(true);
  const [notifDigest, setNotifDigest] = useState(false);

  const [statusMessage, setStatusMessage] = useState('');

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateUserAccount({
      full_name: profileName.trim(),
      email: profileEmail.trim(),
    });
    recordActivity('account_change', `Updated admin profile for ${profileName.trim()}`);
    setStatusMessage('Admin profile settings saved.');
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPasswordError('');
    setStatusMessage('');

    if (newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match.');
      return;
    }

    setPasswordSaving(true);
    try {
      await updateUserPassword(profileEmail, newPassword);
      recordActivity('account_change', 'Updated account password');
      setNewPassword('');
      setConfirmPassword('');
      setStatusMessage('Password updated successfully.');
    } catch (err) {
      setPasswordError(err.message || 'Could not update password.');
    } finally {
      setPasswordSaving(false);
    }
  };

  const handleSaveDirectory = (e) => {
    e.preventDefault();
    recordActivity('account_change', 'Updated directory and notification preferences');
    setStatusMessage('Directory and notification preferences saved.');
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <Text variant="muted">
          Manage your admin profile, password, directory preferences, and notifications.
        </Text>
      </div>

      {statusMessage && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 animate-[var(--animate-fade-in)]"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* 1. Admin Profile Settings */}
        <Card>
          <div className="mb-4 flex items-center gap-2.5">
            <User className="h-5 w-5 text-[#DC2626]" />
            <Heading as="h2" size="h4">
              Admin Profile Settings
            </Heading>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <Input
              label="Full Name"
              leftIcon={User}
              value={profileName}
              onChange={(e) => setProfileName(e.target.value)}
              required
            />
            <Input
              label="Email Address"
              type="email"
              leftIcon={Mail}
              value={profileEmail}
              onChange={(e) => setProfileEmail(e.target.value)}
              required
            />
            <Button type="submit" size="sm" leftIcon={Save}>
              Save Profile
            </Button>
          </form>
        </Card>

        {/* 2. Change Password */}
        <Card>
          <div className="mb-4 flex items-center gap-2.5">
            <Lock className="h-5 w-5 text-[#DC2626]" />
            <Heading as="h2" size="h4">
              Change Password
            </Heading>
          </div>

          <form onSubmit={handleChangePassword} noValidate className="space-y-4">
            <Input
              label="New Password"
              type="password"
              placeholder="Minimum 6 characters"
              leftIcon={Lock}
              value={newPassword}
              onChange={(e) => {
                setNewPassword(e.target.value);
                setPasswordError('');
              }}
              required
            />
            <Input
              label="Confirm New Password"
              type="password"
              placeholder="Re-enter new password"
              leftIcon={Lock}
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                setPasswordError('');
              }}
              error={passwordError}
              required
            />
            <Button
              type="submit"
              size="sm"
              variant="secondary"
              loading={passwordSaving}
            >
              Update Password
            </Button>
          </form>
        </Card>
      </div>

      {/* 3. Account & Security Settings */}
      <Card>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Shield className="h-5 w-5 text-[#DC2626]" />
            <Heading as="h2" size="h4">
              Account &amp; Security Settings
            </Heading>
          </div>
          <Badge variant="primary">{user?.role || 'Super Admin'}</Badge>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-xl bg-[#F9FAFB] p-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[#111827]">
              Role-Based Access Control
            </p>
            <Text variant="caption">
              Your role is managed by a Super Admin. Self-assignment of admin permissions is
              disabled.
            </Text>
          </div>
          <Button variant="outline" size="sm" leftIcon={LogOut} onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </Card>

      {/* 4 & 5. Directory Settings & Notification Preferences */}
      <Card>
        <form onSubmit={handleSaveDirectory} className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <Sliders className="h-5 w-5 text-[#DC2626]" />
              <Heading as="h2" size="h4">
                Directory Settings
              </Heading>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Directory Name"
                value={directoryName}
                onChange={(e) => setDirectoryName(e.target.value)}
              />
              <Input
                label="Public Contact Email"
                type="email"
                value={supportEmail}
                onChange={(e) => setSupportEmail(e.target.value)}
              />
            </div>

            <label className="flex items-center gap-2.5 rounded-xl bg-[#F9FAFB] p-3.5 text-sm font-medium text-[#111827] cursor-pointer">
              <input
                type="checkbox"
                checked={requireConsent}
                onChange={(e) => setRequireConsent(e.target.checked)}
                className="h-4 w-4 accent-[#DC2626]"
              />
              Require explicit donor consent before displaying contact details publicly
            </label>
          </div>

          <div className="space-y-3 border-t border-[#E5E7EB] pt-5">
            <div className="flex items-center gap-2.5">
              <Bell className="h-5 w-5 text-[#DC2626]" />
              <Heading as="h2" size="h4">
                Notification Preferences
              </Heading>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <label className="flex items-center gap-2.5 rounded-xl bg-[#F9FAFB] p-3.5 text-xs font-medium text-[#111827] cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifNewDonor}
                  onChange={(e) => setNotifNewDonor(e.target.checked)}
                  className="h-4 w-4 accent-[#DC2626]"
                />
                New donor registrations
              </label>

              <label className="flex items-center gap-2.5 rounded-xl bg-[#F9FAFB] p-3.5 text-xs font-medium text-[#111827] cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifAvailability}
                  onChange={(e) => setNotifAvailability(e.target.checked)}
                  className="h-4 w-4 accent-[#DC2626]"
                />
                Availability status updates
              </label>

              <label className="flex items-center gap-2.5 rounded-xl bg-[#F9FAFB] p-3.5 text-xs font-medium text-[#111827] cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifDigest}
                  onChange={(e) => setNotifDigest(e.target.checked)}
                  className="h-4 w-4 accent-[#DC2626]"
                />
                Weekly summary digest
              </label>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button type="submit" leftIcon={Save}>
              Save Directory &amp; Notification Settings
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setDirectoryName('LifeDrop Blood Donor Directory');
                setSupportEmail('hello@lifedrop.org');
                setRequireConsent(true);
                setNotifNewDonor(true);
                setNotifAvailability(true);
                setNotifDigest(false);
                setStatusMessage('Settings reset to defaults.');
              }}
            >
              Cancel / Reset
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
