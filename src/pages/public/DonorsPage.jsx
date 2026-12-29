import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Droplet,
  Lock,
  MapPin,
  Phone,
  RotateCcw,
  Search,
  UserCheck,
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
} from '../../components/common';
import { DonorCard } from '../../components/donor/DonorCard';
import { useAppContext } from '../../context/AppContext';
import { BLOOD_GROUPS } from '../../data/mockDonors';
import { fetchDonors } from '../../services/donorService';

const PAGE_SIZE = 6;

export function DonorsPage() {
  const { donors: contextDonors } = useAppContext();
  const [searchParams, setSearchParams] = useSearchParams();

  const [donorList, setDonorList] = useState([]);
  const [loading, setLoading] = useState(true);

  const [nameQuery, setNameQuery] = useState(searchParams.get('q') || '');
  const [bloodGroup, setBloodGroup] = useState(searchParams.get('group') || '');
  const [city, setCity] = useState(searchParams.get('city') || '');
  const [availability, setAvailability] = useState(
    searchParams.get('availability') || 'all'
  );
  const [sortBy, setSortBy] = useState('newest');

  const [currentPage, setCurrentPage] = useState(1);
  const [profileModalDonor, setProfileModalDonor] = useState(null);
  const [contactModalDonor, setContactModalDonor] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);

    fetchDonors(contextDonors)
      .then((data) => {
        if (active) setDonorList(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [contextDonors]);

  const cityOptions = useMemo(
    () => Array.from(new Set(donorList.map((d) => d.city))).sort(),
    [donorList]
  );

  const filteredDonors = useMemo(() => {
    const normalizedQuery = nameQuery.trim().toLowerCase();

    const matched = donorList.filter((donor) => {
      const matchesName =
        !normalizedQuery || donor.full_name.toLowerCase().includes(normalizedQuery);
      const matchesGroup = !bloodGroup || donor.blood_group === bloodGroup;
      const matchesCity = !city || donor.city === city;
      const matchesAvailability =
        availability === 'all' ||
        (availability === 'available' && donor.availability) ||
        (availability === 'unavailable' && !donor.availability);

      return matchesName && matchesGroup && matchesCity && matchesAvailability;
    });

    return [...matched].sort((a, b) => {
      if (sortBy === 'name') return a.full_name.localeCompare(b.full_name);
      if (sortBy === 'donations') {
        return (b.donations_count ?? 0) - (a.donations_count ?? 0);
      }
      if (sortBy === 'available') {
        return Number(b.availability) - Number(a.availability);
      }
      return new Date(b.created_at || 0) - new Date(a.created_at || 0);
    });
  }, [donorList, nameQuery, bloodGroup, city, availability, sortBy]);

  useEffect(() => {
    setCurrentPage(1);
  }, [nameQuery, bloodGroup, city, availability, sortBy]);

  const totalResults = filteredDonors.length;
  const totalPages = Math.max(1, Math.ceil(totalResults / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedDonors = filteredDonors.slice(startIndex, startIndex + PAGE_SIZE);

  const hasActiveFilters =
    Boolean(nameQuery.trim()) ||
    Boolean(bloodGroup) ||
    Boolean(city) ||
    availability !== 'all' ||
    sortBy !== 'newest';

  const clearAllFilters = () => {
    setNameQuery('');
    setBloodGroup('');
    setCity('');
    setAvailability('all');
    setSortBy('newest');
    if (searchParams.toString()) {
      setSearchParams({});
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <div className="space-y-2">
        <Eyebrow icon={Droplet}>Donor Directory</Eyebrow>
        <Heading as="h1" size="h2">
          Find Blood Donors
        </Heading>
        <Text variant="muted" className="max-w-2xl">
          Search registered donors by name, blood group, city, and current availability.
          Contact details are shown only when a donor has given consent.
        </Text>
      </div>

      {/* Filter Bar */}
      <Card>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-3">
            <Input
              label="Search by Donor Name"
              placeholder="e.g. Aarav Sharma..."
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

          <div className="lg:col-span-2">
            <Select
              label="Availability"
              placeholder=""
              options={[
                { value: 'all', label: 'All Statuses' },
                { value: 'available', label: 'Available Only' },
                { value: 'unavailable', label: 'Unavailable Only' },
              ]}
              leftIcon={UserCheck}
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
            />
          </div>

          <div className="lg:col-span-2">
            <Select
              label="Sort By"
              placeholder=""
              options={[
                { value: 'newest', label: 'Newest First' },
                { value: 'available', label: 'Available First' },
                { value: 'name', label: 'Name (A–Z)' },
                { value: 'donations', label: 'Most Donations' },
              ]}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            />
          </div>
        </div>

        <div className="mt-4 space-y-3 border-t border-[#E5E7EB]/70 pt-4">
          {/* Mobile-friendly quick blood group chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[#6B7280] mr-1">
              Quick Group:
            </span>
            <button
              type="button"
              onClick={() => setBloodGroup('')}
              className={`min-h-9 rounded-lg px-3 text-xs font-semibold transition-colors cursor-pointer ${
                !bloodGroup
                  ? 'bg-[#DC2626] text-white'
                  : 'border border-[#E5E7EB] bg-[#F9FAFB] text-[#111827] hover:border-[#DC2626]/40'
              }`}
            >
              All
            </button>
            {BLOOD_GROUPS.map((group) => (
              <button
                key={group}
                type="button"
                onClick={() =>
                  setBloodGroup((prev) => (prev === group ? '' : group))
                }
                className={`min-h-9 min-w-10 rounded-lg px-3 text-xs font-bold transition-colors cursor-pointer ${
                  bloodGroup === group
                    ? 'bg-[#DC2626] text-white shadow-xs'
                    : 'border border-[#E5E7EB] bg-[#F9FAFB] text-[#111827] hover:border-[#DC2626]/40 hover:bg-[#FEF2F2] hover:text-[#DC2626]'
                }`}
              >
                {group}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <Text variant="caption" className="font-medium text-[#111827]">
                {loading
                  ? 'Loading donor directory...'
                  : totalResults === 0
                    ? '0 donors found'
                    : `Showing ${startIndex + 1}–${Math.min(
                        startIndex + PAGE_SIZE,
                        totalResults
                      )} of ${totalResults} ${totalResults === 1 ? 'donor' : 'donors'}`}
              </Text>
              {hasActiveFilters && (
                <Badge variant="primary">Filtered</Badge>
              )}
            </div>

            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                leftIcon={RotateCcw}
                onClick={clearAllFilters}
              >
                Clear All Filters
              </Button>
            )}
          </div>
        </div>
      </Card>

      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: PAGE_SIZE }).map((_, idx) => (
            <Card key={idx} className="space-y-4 animate-pulse">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-[#E5E7EB]" />
                  <div className="space-y-2">
                    <div className="h-4 w-28 rounded bg-[#E5E7EB]" />
                    <div className="h-3 w-20 rounded bg-[#F3F4F6]" />
                  </div>
                </div>
                <div className="h-6 w-10 rounded-full bg-[#FEF2F2]" />
              </div>
              <div className="h-9 w-full rounded-xl bg-[#F9FAFB]" />
              <div className="flex gap-2 pt-2">
                <div className="h-9 flex-1 rounded-lg bg-[#F3F4F6]" />
                <div className="h-9 flex-1 rounded-lg bg-[#FEF2F2]" />
              </div>
            </Card>
          ))}
        </div>
      ) : paginatedDonors.length > 0 ? (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {paginatedDonors.map((donor) => (
              <DonorCard
                key={donor.id}
                donor={donor}
                onViewProfile={(d) => setProfileModalDonor(d)}
                onViewContact={(d) => setContactModalDonor(d)}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <nav
              aria-label="Donor directory pagination"
              className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E7EB] pt-6"
            >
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
                    className={`h-9 min-w-9 rounded-lg px-3 text-xs font-semibold transition-colors cursor-pointer ${
                      page === safePage
                        ? 'bg-[#DC2626] text-white'
                        : 'border border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#FEF2F2] hover:text-[#DC2626]'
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
            </nav>
          )}
        </>
      ) : (
        <Card className="py-14 text-center">
          <Search className="mx-auto mb-3 h-9 w-9 text-[#6B7280]" />
          <Heading as="h3" size="h4">
            No matching donors found
          </Heading>
          <Text variant="muted" className="mx-auto mt-1 max-w-md">
            No registered donors match your current filter combination. Try adjusting your
            blood group, city, or availability filter.
          </Text>
          {hasActiveFilters && (
            <div className="mt-5">
              <Button variant="secondary" leftIcon={RotateCcw} onClick={clearAllFilters}>
                Clear All Filters
              </Button>
            </div>
          )}
        </Card>
      )}

      {/* View Profile Modal */}
      {profileModalDonor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/40 p-4 backdrop-blur-xs animate-[var(--animate-fade-in)]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="donor-profile-title"
        >
          <Card className="w-full max-w-md space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FEF2F2] font-[var(--font-display)] text-base font-extrabold text-[#DC2626]">
                  {profileModalDonor.blood_group}
                </span>
                <div>
                  <div className="flex items-center gap-1.5">
                    <Heading as="h3" size="h4" id="donor-profile-title">
                      {profileModalDonor.full_name}
                    </Heading>
                    {profileModalDonor.verified && (
                      <CheckCircle2 className="h-4 w-4 text-[#DC2626]" />
                    )}
                  </div>
                  <Text variant="caption" className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {profileModalDonor.city}
                  </Text>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setProfileModalDonor(null)}
                className="rounded-lg p-1.5 text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] cursor-pointer"
                aria-label="Close profile modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {profileModalDonor.bio && (
              <Text variant="muted">{profileModalDonor.bio}</Text>
            )}

            <div className="space-y-2 rounded-xl bg-[#F9FAFB] p-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[#6B7280]">Status</span>
                <Badge variant={profileModalDonor.availability ? 'success' : 'neutral'} dot>
                  {profileModalDonor.availability ? 'Available' : 'Unavailable'}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#6B7280]">Last Donated</span>
                <span className="font-semibold text-[#111827]">
                  {profileModalDonor.last_donated || 'First-time donor'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#6B7280]">Total Donations</span>
                <span className="font-semibold text-[#111827]">
                  {profileModalDonor.donations_count ?? 0}
                </span>
              </div>
            </div>

            {!profileModalDonor.contact_consent && (
              <div className="flex items-start gap-2.5 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3 text-xs text-[#6B7280]">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#6B7280]" />
                <span>
                  This donor has chosen not to share direct contact details publicly.
                </span>
              </div>
            )}

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setProfileModalDonor(null)}>
                Close
              </Button>
              {profileModalDonor.contact_consent && profileModalDonor.phone && (
                <Button
                  leftIcon={Phone}
                  onClick={() => {
                    const donor = profileModalDonor;
                    setProfileModalDonor(null);
                    setContactModalDonor(donor);
                  }}
                >
                  View Contact
                </Button>
              )}
            </div>
          </Card>
        </div>
      )}

      {/* Consent-Gated View Contact Modal */}
      {contactModalDonor && contactModalDonor.contact_consent && contactModalDonor.phone && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/40 p-4 backdrop-blur-xs animate-[var(--animate-fade-in)]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="donor-contact-title"
        >
          <Card className="w-full max-w-md space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FEF2F2] font-[var(--font-display)] text-sm font-extrabold text-[#DC2626]">
                  {contactModalDonor.blood_group}
                </span>
                <div>
                  <Heading as="h3" size="h4" id="donor-contact-title">
                    {contactModalDonor.full_name}
                  </Heading>
                  <Text variant="caption">{contactModalDonor.city}</Text>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setContactModalDonor(null)}
                className="rounded-lg p-1.5 text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] cursor-pointer"
                aria-label="Close contact modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-xl bg-[#F9FAFB] p-4 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#6B7280]">Phone Number</span>
                <span className="font-semibold text-[#111827]">
                  {contactModalDonor.phone}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#6B7280]">Consent Status</span>
                <Badge variant="success" dot>
                  Shared with Consent
                </Badge>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setContactModalDonor(null)}>
                Close
              </Button>
              <a href={`tel:${contactModalDonor.phone}`}>
                <Button leftIcon={Phone}>Call Donor</Button>
              </a>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
