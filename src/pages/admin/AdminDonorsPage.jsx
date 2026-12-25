import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Edit3,
  Eye,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  RotateCcw,
  Search,
  Trash2,
  UserCheck,
  UserPlus,
  X,
} from 'lucide-react';
import { DonorFormModal } from '../../components/admin/DonorFormModal';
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
import { BLOOD_GROUPS } from '../../data/mockDonors';
import {
  createDonor,
  deleteDonorRecord,
  fetchAllDonorsForAdmin,
  updateDonorProfile,
} from '../../services/donorService';

const PAGE_SIZE = 6;

export function AdminDonorsPage() {
  const {
    donors: contextDonors,
    isAdmin,
    addDonor,
    updateDonor,
    deleteDonor,
  } = useAppContext();
  const [searchParams, setSearchParams] = useSearchParams();

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const [nameQuery, setNameQuery] = useState(searchParams.get('q') || '');
  const [bloodGroup, setBloodGroup] = useState('');
  const [city, setCity] = useState('');
  const [availability, setAvailability] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  const [formModal, setFormModal] = useState({ open: false, mode: 'add', donor: null });
  const [viewDonor, setViewDonor] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    setNameQuery(searchParams.get('q') || '');
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setErrorMessage('');

    fetchAllDonorsForAdmin(contextDonors)
      .then((data) => {
        if (active) setRows(data);
      })
      .catch((err) => {
        if (active) setErrorMessage(err.message || 'Failed to load donor records.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [contextDonors]);

  const cityOptions = useMemo(
    () => Array.from(new Set(rows.map((d) => d.city))).sort(),
    [rows]
  );

  const filteredRows = useMemo(() => {
    const q = nameQuery.trim().toLowerCase();
    return rows.filter((donor) => {
      const matchesName =
        !q ||
        donor.full_name.toLowerCase().includes(q) ||
        donor.city.toLowerCase().includes(q) ||
        donor.id.toLowerCase().includes(q);
      const matchesGroup = !bloodGroup || donor.blood_group === bloodGroup;
      const matchesCity = !city || donor.city === city;
      const matchesAvailability =
        availability === 'all' ||
        (availability === 'available' && donor.availability) ||
        (availability === 'unavailable' && !donor.availability);

      return matchesName && matchesGroup && matchesCity && matchesAvailability;
    });
  }, [rows, nameQuery, bloodGroup, city, availability]);

  useEffect(() => {
    setCurrentPage(1);
  }, [nameQuery, bloodGroup, city, availability]);

  const totalResults = filteredRows.length;
  const totalPages = Math.max(1, Math.ceil(totalResults / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedRows = filteredRows.slice(startIndex, startIndex + PAGE_SIZE);

  const hasFilters =
    Boolean(nameQuery.trim()) ||
    Boolean(bloodGroup) ||
    Boolean(city) ||
    availability !== 'all';

  const clearFilters = () => {
    setNameQuery('');
    setBloodGroup('');
    setCity('');
    setAvailability('all');
    if (searchParams.has('q')) {
      setSearchParams({});
    }
  };

  if (!isAdmin) {
    return (
      <Card className="py-12 text-center">
        <Heading as="h2" size="h4">
          Administrator Access Required
        </Heading>
        <Text variant="muted" className="mt-1">
          Only authorized administrators can manage donor records.
        </Text>
      </Card>
    );
  }

  const handleSaveDonor = async (payload) => {
    setActionLoading(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      if (formModal.mode === 'add') {
        const created = await createDonor(payload);
        addDonor(created);
        setSuccessMessage(`Donor "${created.full_name}" added successfully.`);
      } else if (formModal.donor) {
        await updateDonorProfile(formModal.donor.id, payload);
        updateDonor(formModal.donor.id, payload);
        setSuccessMessage(`Donor "${payload.full_name}" updated successfully.`);
      }
      setFormModal({ open: false, mode: 'add', donor: null });
    } catch (err) {
      setErrorMessage(err.message || 'Could not save donor record.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleToggleAvailability = async (donor) => {
    setActionLoading(true);
    setErrorMessage('');
    setSuccessMessage('');
    try {
      const nextAvailability = !donor.availability;
      await updateDonorProfile(donor.id, { availability: nextAvailability });
      updateDonor(donor.id, { availability: nextAvailability });
      setSuccessMessage(
        `${donor.full_name} is now marked as ${
          nextAvailability ? 'Available' : 'Unavailable'
        }.`
      );
    } catch (err) {
      setErrorMessage(err.message || 'Failed to update donor availability.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setActionLoading(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      await deleteDonorRecord(deleteTarget.id);
      deleteDonor(deleteTarget.id);
      setSuccessMessage(`Donor "${deleteTarget.full_name}" deleted.`);
      setDeleteTarget(null);
    } catch (err) {
      setErrorMessage(err.message || 'Failed to delete donor record.');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <Text variant="muted">
            Search, filter, add, edit, or remove registered blood donors.
          </Text>
        </div>
        <Button
          leftIcon={UserPlus}
          onClick={() => setFormModal({ open: true, mode: 'add', donor: null })}
        >
          Add Donor
        </Button>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-xl border border-[#D62839]/30 bg-[#FFF1F2] px-4 py-3 text-sm font-medium text-[#D62839]"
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

      <Card>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4">
            <Input
              label="Search by Donor Name"
              placeholder="Name, city, or ID..."
              leftIcon={Search}
              value={nameQuery}
              onChange={(e) => setNameQuery(e.target.value)}
            />
          </div>

          <div className="lg:col-span-2">
            <Select
              label="Blood Group"
              placeholder="All Groups"
              options={BLOOD_GROUPS}
              value={bloodGroup}
              onChange={(e) => setBloodGroup(e.target.value)}
            />
          </div>

          <div className="lg:col-span-3">
            <Select
              label="City"
              placeholder="All Cities"
              options={cityOptions}
              leftIcon={MapPin}
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>

          <div className="lg:col-span-3">
            <Select
              label="Availability"
              placeholder=""
              leftIcon={UserCheck}
              options={[
                { value: 'all', label: 'All Statuses' },
                { value: 'available', label: 'Available' },
                { value: 'unavailable', label: 'Unavailable' },
              ]}
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7EB]/70 pt-3.5">
          <Text variant="caption" className="font-medium text-[#202431]">
            {loading
              ? 'Loading donors...'
              : `Showing ${totalResults === 0 ? 0 : startIndex + 1}–${Math.min(
                  startIndex + PAGE_SIZE,
                  totalResults
                )} of ${totalResults} donor(s)`}
          </Text>

          {hasFilters && (
            <Button
              size="sm"
              variant="ghost"
              leftIcon={RotateCcw}
              onClick={clearFilters}
            >
              Clear Filters
            </Button>
          )}
        </div>
      </Card>

      <Card padding="p-0" className="overflow-hidden">
        {loading ? (
          <div className="space-y-3 p-6 animate-pulse">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-11 rounded-xl bg-[#F3F4F6]" />
            ))}
          </div>
        ) : paginatedRows.length === 0 ? (
          <div className="py-14 text-center">
            <Search className="mx-auto mb-3 h-8 w-8 text-[#777777]" />
            <Heading as="h3" size="h4">
              No donors match your filters
            </Heading>
            <Text variant="muted" className="mt-1">
              Try clearing filters or adding a new donor.
            </Text>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] text-left text-sm">
              <thead className="border-b border-[#E5E7EB] bg-[#F8F9FB] text-xs uppercase text-[#777777]">
                <tr>
                  <th className="px-4 py-3.5 font-semibold">Donor ID</th>
                  <th className="px-4 py-3.5 font-semibold">Donor Name</th>
                  <th className="px-4 py-3.5 font-semibold">Blood Group</th>
                  <th className="px-4 py-3.5 font-semibold">City</th>
                  <th className="px-4 py-3.5 font-semibold">Phone Number</th>
                  <th className="px-4 py-3.5 font-semibold">Email</th>
                  <th className="px-4 py-3.5 font-semibold">Availability</th>
                  <th className="px-4 py-3.5 font-semibold">Registration Date</th>
                  <th className="px-4 py-3.5 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] bg-white">
                {paginatedRows.map((donor) => (
                  <tr key={donor.id} className="transition-colors hover:bg-[#F8F9FB]/70">
                    <td className="px-4 py-3.5 font-mono text-xs font-semibold text-[#777777]">
                      {donor.id}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-[#202431]">
                      <div className="flex items-center gap-1.5">
                        <span>{donor.full_name}</span>
                        {donor.verified && (
                          <CheckCircle2
                            className="h-3.5 w-3.5 text-[#D62839]"
                            title="Verified"
                          />
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <Badge variant="primary" className="font-bold">
                        {donor.blood_group}
                      </Badge>
                    </td>
                    <td className="px-4 py-3.5 text-[#777777]">{donor.city}</td>
                    <td className="px-4 py-3.5 text-[#202431]">{donor.phone}</td>
                    <td className="px-4 py-3.5 text-[#777777]">
                      {donor.email || '—'}
                    </td>
                    <td className="px-4 py-3.5">
                      <Badge variant={donor.availability ? 'success' : 'neutral'} dot>
                        {donor.availability ? 'Available' : 'Unavailable'}
                      </Badge>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#777777]">
                      {donor.created_at?.split('T')[0]}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setViewDonor(donor)}
                          title="View Details"
                          aria-label={`View ${donor.full_name}`}
                          className="rounded-lg p-1.5 text-[#777777] hover:bg-[#F3F4F6] hover:text-[#202431] cursor-pointer"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleAvailability(donor)}
                          disabled={actionLoading}
                          title="Toggle Availability"
                          aria-label={`Toggle availability for ${donor.full_name}`}
                          className="rounded-lg p-1.5 text-[#777777] hover:bg-[#FFF1F2] hover:text-[#D62839] cursor-pointer"
                        >
                          <RefreshCw className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setFormModal({ open: true, mode: 'edit', donor })
                          }
                          title="Edit Donor"
                          aria-label={`Edit ${donor.full_name}`}
                          className="rounded-lg p-1.5 text-[#777777] hover:bg-[#FFF1F2] hover:text-[#D62839] cursor-pointer"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(donor)}
                          title="Delete Donor"
                          aria-label={`Delete ${donor.full_name}`}
                          className="rounded-lg p-1.5 text-[#777777] hover:bg-[#FFF1F2] hover:text-[#D62839] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7EB] bg-white px-5 py-3.5">
            <Text variant="caption">
              Page {safePage} of {totalPages}
            </Text>
            <div className="flex items-center gap-1.5">
              <Button
                size="sm"
                variant="outline"
                leftIcon={ChevronLeft}
                disabled={safePage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              >
                Previous
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={`h-9 min-w-9 rounded-lg px-3 text-xs font-semibold cursor-pointer ${
                    page === safePage
                      ? 'bg-[#D62839] text-white'
                      : 'border border-[#E5E7EB] bg-white text-[#202431] hover:bg-[#FFF1F2] hover:text-[#D62839]'
                  }`}
                >
                  {page}
                </button>
              ))}
              <Button
                size="sm"
                variant="outline"
                rightIcon={ChevronRight}
                disabled={safePage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </Card>

      <DonorFormModal
        isOpen={formModal.open}
        mode={formModal.mode}
        initialDonor={formModal.donor}
        isSaving={actionLoading}
        onClose={() => setFormModal({ open: false, mode: 'add', donor: null })}
        onSubmit={handleSaveDonor}
      />

      {viewDonor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#202431]/45 p-4 backdrop-blur-xs animate-[var(--animate-fade-in)]"
          role="dialog"
          aria-modal="true"
        >
          <Card className="w-full max-w-md space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF1F2] font-[var(--font-display)] text-sm font-extrabold text-[#D62839]">
                  {viewDonor.blood_group}
                </span>
                <div>
                  <Heading as="h3" size="h4">
                    {viewDonor.full_name}
                  </Heading>
                  <Text variant="caption">
                    {viewDonor.id} &bull; {viewDonor.city}
                  </Text>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setViewDonor(null)}
                className="rounded-lg p-1.5 text-[#777777] hover:bg-[#F3F4F6] cursor-pointer"
                aria-label="Close details"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {viewDonor.bio && <Text variant="muted">{viewDonor.bio}</Text>}

            <div className="space-y-2 rounded-xl bg-[#F8F9FB] p-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[#777777]">
                  <Phone className="h-3.5 w-3.5" /> Phone
                </span>
                <span className="font-semibold text-[#202431]">{viewDonor.phone}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[#777777]">
                  <Mail className="h-3.5 w-3.5" /> Email
                </span>
                <span className="font-semibold text-[#202431]">
                  {viewDonor.email || '—'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#777777]">Availability</span>
                <Badge variant={viewDonor.availability ? 'success' : 'neutral'} dot>
                  {viewDonor.availability ? 'Available' : 'Unavailable'}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#777777]">Contact Consent</span>
                <Badge variant={viewDonor.contact_consent ? 'success' : 'neutral'}>
                  {viewDonor.contact_consent ? 'Granted' : 'Withdrawn'}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#777777]">Registered</span>
                <span className="font-semibold text-[#202431]">
                  {viewDonor.created_at?.split('T')[0]}
                </span>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setViewDonor(null)}>
                Close
              </Button>
              <Button
                onClick={() => {
                  const target = viewDonor;
                  setViewDonor(null);
                  setFormModal({ open: true, mode: 'edit', donor: target });
                }}
              >
                Edit Donor
              </Button>
            </div>
          </Card>
        </div>
      )}

      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#202431]/45 p-4 backdrop-blur-xs animate-[var(--animate-fade-in)]"
          role="dialog"
          aria-modal="true"
        >
          <Card className="w-full max-w-md space-y-4">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF1F2] text-[#D62839]">
                <AlertTriangle className="h-5 w-5" />
              </span>
              <div>
                <Heading as="h3" size="h4">
                  Delete Donor Record?
                </Heading>
                <Text variant="muted" className="mt-1">
                  Are you sure you want to delete{' '}
                  <strong>{deleteTarget.full_name}</strong> ({deleteTarget.blood_group})?
                  This action cannot be undone.
                </Text>
              </div>
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <Button
                variant="outline"
                onClick={() => setDeleteTarget(null)}
                disabled={actionLoading}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                loading={actionLoading}
                onClick={handleConfirmDelete}
              >
                Delete Donor
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
