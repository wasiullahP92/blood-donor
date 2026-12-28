import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Edit3,
  Lock,
  Mail,
  Power,
  Shield,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  Heading,
  Input,
  Select,
  Text,
} from '../../components/common';
import { useAppContext } from '../../context/AppContext';
import {
  ADMIN_PERMISSIONS,
  ADMIN_ROLES,
  createAdminAccount,
  fetchAdminAccounts,
  updateAdminAccountRecord,
} from '../../services/adminUserService';

const EMPTY_ADMIN_FORM = {
  full_name: '',
  email: '',
  role: 'Admin',
  permissions: ['manage_donors', 'view_logs'],
};

export function AdminUsersPage() {
  const {
    user,
    isSuperAdmin,
    adminAccounts,
    addAdminAccount,
    updateAdminAccount,
  } = useAppContext();

  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const [modalState, setModalState] = useState({ open: false, mode: 'add', account: null });
  const [confirmTarget, setConfirmTarget] = useState(null);
  const [form, setForm] = useState(EMPTY_ADMIN_FORM);
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchAdminAccounts(adminAccounts)
      .then((data) => {
        if (active) setAccounts(data);
      })
      .catch((err) => {
        if (active) setErrorMessage(err.message || 'Failed to load admin accounts.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [adminAccounts]);

  const openAddModal = () => {
    if (!isSuperAdmin) return;
    setForm(EMPTY_ADMIN_FORM);
    setFormErrors({});
    setModalState({ open: true, mode: 'add', account: null });
  };

  const openEditModal = (account) => {
    if (!isSuperAdmin) return;
    setForm({
      full_name: account.full_name,
      email: account.email,
      role: account.role,
      permissions: account.permissions || [],
    });
    setFormErrors({});
    setModalState({ open: true, mode: 'edit', account });
  };

  const togglePermission = (permKey) => {
    setForm((prev) => {
      const exists = prev.permissions.includes(permKey);
      return {
        ...prev,
        permissions: exists
          ? prev.permissions.filter((p) => p !== permKey)
          : [...prev.permissions, permKey],
      };
    });
  };

  const handleSaveAccount = async (e) => {
    e.preventDefault();
    if (!isSuperAdmin) {
      setErrorMessage('Only Super Admins can manage administrator accounts.');
      return;
    }

    const nextErrors = {};
    if (modalState.mode === 'add') {
      if (!form.full_name.trim()) nextErrors.full_name = 'Full name is required.';
      if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        nextErrors.email = 'Enter a valid email address.';
      }
      if (
        accounts.some((a) => a.email.toLowerCase() === form.email.trim().toLowerCase())
      ) {
        nextErrors.email = 'An admin account with this email already exists.';
      }
    }

    if (Object.keys(nextErrors).length > 0) {
      setFormErrors(nextErrors);
      return;
    }

    setSaving(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      if (modalState.mode === 'add') {
        const created = await createAdminAccount({
          full_name: form.full_name.trim(),
          email: form.email.trim(),
          role: form.role,
          permissions: form.permissions,
        });
        addAdminAccount(created);
        setSuccessMessage(`Added ${created.role} account for ${created.full_name}.`);
      } else if (modalState.account) {
        if (
          user?.email &&
          modalState.account.email.toLowerCase() === user.email.toLowerCase()
        ) {
          setErrorMessage('You cannot modify your own role or permissions.');
          setSaving(false);
          return;
        }
        await updateAdminAccountRecord(modalState.account.id, {
          role: form.role,
          permissions: form.permissions,
        });
        updateAdminAccount(modalState.account.id, {
          role: form.role,
          permissions: form.permissions,
        });
        setSuccessMessage(
          `Updated role and permissions for ${modalState.account.full_name}.`
        );
      }
      setModalState({ open: false, mode: 'add', account: null });
    } catch (err) {
      setErrorMessage(err.message || 'Could not save admin account.');
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmToggleActive = async () => {
    const account = confirmTarget;
    if (!account || !isSuperAdmin) return;
    if (user?.email && account.email.toLowerCase() === user.email.toLowerCase()) {
      setErrorMessage('You cannot deactivate your own active session.');
      setConfirmTarget(null);
      return;
    }

    setSaving(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const nextActive = !account.active;
      await updateAdminAccountRecord(account.id, { active: nextActive });
      updateAdminAccount(account.id, { active: nextActive });
      setSuccessMessage(
        `${account.full_name} has been ${nextActive ? 'activated' : 'deactivated'}.`
      );
      setConfirmTarget(null);
    } catch (err) {
      setErrorMessage(err.message || 'Failed to update account status.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <Text variant="muted">
            Manage authorized administrators, assign roles, and control module permissions.
          </Text>
        </div>

        {isSuperAdmin && (
          <Button leftIcon={UserPlus} onClick={openAddModal}>
            Add Administrator
          </Button>
        )}
      </div>

      {!isSuperAdmin && (
        <div className="flex items-start gap-3 rounded-xl border border-[#E5E7EB] bg-white p-4 text-sm text-[#6B7280]">
          <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" />
          <span>
            You are signed in as <strong>Admin</strong>. Adding administrators, assigning
            roles, and changing account status are restricted to{' '}
            <strong>Super Admin</strong> accounts.
          </span>
        </div>
      )}

      {errorMessage && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-xl border border-[#DC2626]/30 bg-[#FEF2F2] px-4 py-3 text-sm font-medium text-[#DC2626]"
        >
          <span>{errorMessage}</span>
          <button
            type="button"
            onClick={() => setErrorMessage('')}
            className="cursor-pointer"
            aria-label="Dismiss error"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {successMessage && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 animate-[var(--animate-fade-in)]"
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {successMessage}
          </span>
          <button
            type="button"
            onClick={() => setSuccessMessage('')}
            className="cursor-pointer"
            aria-label="Dismiss notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <Card padding="p-0" className="overflow-hidden">
        {loading ? (
          <div className="space-y-3 p-6 animate-pulse">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-12 rounded-xl bg-[#F3F4F6]" />
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs uppercase text-[#6B7280]">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Administrator</th>
                  <th className="px-5 py-3.5 font-semibold">Role</th>
                  <th className="px-5 py-3.5 font-semibold">Permissions</th>
                  <th className="px-5 py-3.5 font-semibold">Status</th>
                  <th className="px-5 py-3.5 font-semibold">Added</th>
                  <th className="px-5 py-3.5 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] bg-white">
                {accounts.map((acc) => {
                  const isSelf =
                    user?.email && acc.email.toLowerCase() === user.email.toLowerCase();

                  return (
                    <tr key={acc.id} className="hover:bg-[#F9FAFB]/70">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-[#111827]">{acc.full_name}</p>
                        <p className="text-xs text-[#6B7280]">{acc.email}</p>
                      </td>
                      <td className="px-5 py-4">
                        <Badge variant={acc.role === 'Super Admin' ? 'solid' : 'primary'}>
                          <Shield className="h-3 w-3" />
                          {acc.role}
                        </Badge>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex flex-wrap gap-1.5">
                          {(acc.permissions || []).map((perm) => (
                            <span
                              key={perm}
                              className="rounded-md bg-[#F9FAFB] border border-[#E5E7EB] px-2 py-0.5 text-[11px] font-medium text-[#111827]"
                            >
                              {ADMIN_PERMISSIONS.find((p) => p.key === perm)?.label || perm}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <Badge variant={acc.active ? 'success' : 'neutral'} dot>
                          {acc.active ? 'Active' : 'Inactive'}
                        </Badge>
                      </td>
                      <td className="px-5 py-4 text-xs text-[#6B7280]">
                        {acc.created_at?.split('T')[0]}
                      </td>
                      <td className="px-5 py-4 text-right">
                        {isSuperAdmin && !isSelf ? (
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => openEditModal(acc)}
                              title="Edit Role & Permissions"
                              aria-label={`Edit ${acc.full_name}`}
                              className="rounded-lg p-1.5 text-[#6B7280] hover:bg-[#FEF2F2] hover:text-[#DC2626] cursor-pointer"
                            >
                              <Edit3 className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              disabled={saving}
                              onClick={() => setConfirmTarget(acc)}
                              title={acc.active ? 'Deactivate Account' : 'Activate Account'}
                              aria-label={`Toggle status for ${acc.full_name}`}
                              className="rounded-lg p-1.5 text-[#6B7280] hover:bg-[#FEF2F2] hover:text-[#DC2626] cursor-pointer"
                            >
                              <Power className="h-4 w-4" />
                            </button>
                          </div>
                        ) : (
                          <Text variant="caption">
                            {isSelf ? 'Current session' : 'View only'}
                          </Text>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {modalState.open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/45 p-4 backdrop-blur-xs animate-[var(--animate-fade-in)]"
          role="dialog"
          aria-modal="true"
        >
          <Card className="w-full max-w-lg space-y-5">
            <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
              <Heading as="h2" size="h4">
                {modalState.mode === 'add'
                  ? 'Add Authorized Administrator'
                  : `Manage Role & Permissions: ${modalState.account?.full_name}`}
              </Heading>
              <button
                type="button"
                onClick={() => setModalState({ open: false, mode: 'add', account: null })}
                className="rounded-lg p-1.5 text-[#6B7280] hover:bg-[#F3F4F6] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveAccount} noValidate className="space-y-4">
              {modalState.mode === 'add' && (
                <>
                  <Input
                    label="Full Name"
                    placeholder="e.g. Dr. Samuel Lee"
                    leftIcon={User}
                    value={form.full_name}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, full_name: e.target.value }));
                      setFormErrors((p) => ({ ...p, full_name: '' }));
                    }}
                    error={formErrors.full_name}
                    required
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    placeholder="admin@lifedrop.org"
                    leftIcon={Mail}
                    value={form.email}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, email: e.target.value }));
                      setFormErrors((p) => ({ ...p, email: '' }));
                    }}
                    error={formErrors.email}
                    required
                  />
                </>
              )}

              <Select
                label="Assign Role"
                placeholder=""
                options={ADMIN_ROLES}
                value={form.role}
                onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
              />

              <div className="space-y-2">
                <p className="text-sm font-medium text-[#111827]">Permissions</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {ADMIN_PERMISSIONS.map((perm) => (
                    <label
                      key={perm.key}
                      className="flex items-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3 text-xs font-medium text-[#111827] cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={form.permissions.includes(perm.key)}
                        onChange={() => togglePermission(perm.key)}
                        className="h-4 w-4 accent-[#DC2626]"
                      />
                      {perm.label}
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2.5 border-t border-[#E5E7EB] pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    setModalState({ open: false, mode: 'add', account: null })
                  }
                  disabled={saving}
                >
                  Cancel
                </Button>
                <Button type="submit" loading={saving}>
                  {modalState.mode === 'add' ? 'Add Administrator' : 'Save Permissions'}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      {/* Confirmation Modal before sensitive status change */}
      {confirmTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/45 p-4 backdrop-blur-xs animate-[var(--animate-fade-in)]"
          role="dialog"
          aria-modal="true"
        >
          <Card className="w-full max-w-md space-y-4">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#DC2626]">
                <AlertTriangle className="h-5 w-5" />
              </span>
              <div>
                <Heading as="h3" size="h4">
                  {confirmTarget.active ? 'Deactivate Admin Account?' : 'Activate Admin Account?'}
                </Heading>
                <Text variant="muted" className="mt-1">
                  Are you sure you want to{' '}
                  {confirmTarget.active ? 'deactivate' : 'activate'}{' '}
                  <strong>{confirmTarget.full_name}</strong> ({confirmTarget.role})?
                </Text>
              </div>
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <Button
                variant="outline"
                onClick={() => setConfirmTarget(null)}
                disabled={saving}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                loading={saving}
                onClick={handleConfirmToggleActive}
              >
                {confirmTarget.active ? 'Deactivate' : 'Activate'}
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
