import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Droplet,
  Lock,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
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
import { BloodCompatibilityHelper } from '../../components/common/BloodCompatibilityHelper';
import { DonorCard } from '../../components/donor/DonorCard';
import { useAppContext } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import { BLOOD_GROUPS } from '../../data/mockDonors';
import { submitSafetyReport } from '../../services/requestService';
import {
  BLOOD_COMPATIBILITY,
  buildWhatsAppUrl,
  evaluateSmartAvailability,
  maskPhone,
  NEARBY_CITIES,
  PAKISTANI_CITIES,
} from '../../utils/donorUtils';

const PAGE_SIZE = 6;

export function DonorsPage() {
  const { donors, donorsLoading, isAuthenticated } = useAppContext();
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const [nameQuery, setNameQuery] = useState(searchParams.get('q') || '');
  const [bloodGroup, setBloodGroup] = useState(searchParams.get('group') || '');
  const [compatiblePatient, setCompatiblePatient] = useState(
    searchParams.get('compatible') || ''
  );
  const [city, setCity] = useState(searchParams.get('city') || '');
  const [availability, setAvailability] = useState(
    searchParams.get('availability') || 'all'
  );
  const [sortBy, setSortBy] = useState('available');

  const [currentPage, setCurrentPage] = useState(1);
  const [profileModalDonor, setProfileModalDonor] = useState(null);
  const [toast, setToast] = useState('');

  // Sync URL query params when navigated from homepage or compatibility helper
  useEffect(() => {
    const g = searchParams.get('group') || '';
    const c = searchParams.get('city') || '';
    const comp = searchParams.get('compatible') || '';
    const avail = searchParams.get('availability') || 'all';
    if (g) setBloodGroup(g);
    if (c) setCity(c);
    if (comp) setCompatiblePatient(comp);
    if (searchParams.has('availability')) setAvailability(avail);
  }, [searchParams]);

  // Always show full Pakistani city list + any custom cities from DB
  const cityOptions = useMemo(
    () =>
      Array.from(
        new Set([
          ...PAKISTANI_CITIES,
          ...donors.map((d) => d.city?.trim()).filter(Boolean),
        ])
      ),
    [donors]
  );

  const filteredDonors = useMemo(() => {
    const normalizedQuery = nameQuery.trim().toLowerCase();
    const compatibleList = compatiblePatient
      ? BLOOD_COMPATIBILITY[compatiblePatient] || [compatiblePatient]
      : null;

    const matched = donors.filter((donor) => {
      const matchesName =
        !normalizedQuery ||
        donor.full_name?.toLowerCase().includes(normalizedQuery) ||
        donor.city?.toLowerCase().includes(normalizedQuery) ||
        donor.area_hospital?.toLowerCase().includes(normalizedQuery);

      const matchesGroup = compatibleList
        ? compatibleList.includes(donor.blood_group)
        : !bloodGroup || donor.blood_group === bloodGroup;

      const matchesCity =
        !city || donor.city?.toLowerCase() === city.toLowerCase();

      const { canDonate } = evaluateSmartAvailability(donor);
      const matchesAvailability =
        availability === 'all' ||
        (availability === 'available' && canDonate) ||
        (availability === 'unavailable' && !canDonate);

      return matchesName && matchesGroup && matchesCity && matchesAvailability;
    });

    return [...matched].sort((a, b) => {
      if (sortBy === 'name') return a.full_name.localeCompare(b.full_name);
      if (sortBy === 'donations') {
        return (b.donations_count ?? 0) - (a.donations_count ?? 0);
      }
      if (sortBy === 'available') {
        const aAvail = Number(evaluateSmartAvailability(a).canDonate);
        const bAvail = Number(evaluateSmartAvailability(b).canDonate);
        if (bAvail !== aAvail) return bAvail - aAvail;
      }
      return new Date(b.created_at || 0) - new Date(a.created_at || 0);
    });
  }, [donors, nameQuery, bloodGroup, compatiblePatient, city, availability, sortBy]);

  useEffect(() => {
    setCurrentPage(1);
  }, [nameQuery, bloodGroup, compatiblePatient, city, availability, sortBy]);

  const totalResults = filteredDonors.length;
  const totalPages = Math.max(1, Math.ceil(totalResults / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedDonors = filteredDonors.slice(startIndex, startIndex + PAGE_SIZE);

  const hasActiveFilters =
    Boolean(nameQuery.trim()) ||
    Boolean(bloodGroup) ||
    Boolean(compatiblePatient) ||
    Boolean(city) ||
    availability !== 'all' ||
    sortBy !== 'available';

  const clearAllFilters = () => {
    setNameQuery('');
    setBloodGroup('');
    setCompatiblePatient('');
    setCity('');
    setAvailability('all');
    setSortBy('available');
    if (searchParams.toString()) {
      setSearchParams({});
    }
  };

  const nearbySuggestions = useMemo(() => {
    if (!city) return ['Peshawar', 'Islamabad', 'Lahore'];
    return NEARBY_CITIES[city] || ['Peshawar', 'Rawalpindi', 'Islamabad'];
  }, [city]);

  const handleReportDonor = async (donor) => {
    await submitSafetyReport({
      target_type: 'donor',
      target_id: donor.id,
      reason: 'Reported from donor directory',
    });
    setToast(`Thank you. "${donor.full_name}" has been flagged for admin review.`);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <Eyebrow icon={Droplet}>{t('navFindDonors')}</Eyebrow>
          <Heading as="h1" size="h2">
            {t('donorsPageTitle')}
          </Heading>
          <Text variant="muted" className="max-w-2xl">
            {t('donorsPageSubtitle')}
          </Text>
        </div>

        <Link to="/requests">
          <Button variant="secondary" size="sm" leftIcon={Plus}>
            {t('postUrgentRequestBtn')}
          </Button>
        </Link>
      </div>

      {toast && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {toast}
          </span>
          <button type="button" onClick={() => setToast('')} className="cursor-pointer">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Filter Bar */}
      <Card>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-3">
            <Input
              label={t('searchLabel')}
              placeholder={t('searchPlaceholder')}
              leftIcon={Search}
              value={nameQuery}
              onChange={(e) => setNameQuery(e.target.value)}
            />
          </div>

          <div className="lg:col-span-2">
            <Select
              label={t('bloodGroupLabel')}
              placeholder={t('allBloodGroups')}
              options={BLOOD_GROUPS}
              value={bloodGroup}
              onChange={(e) => {
                setCompatiblePatient('');
                setBloodGroup(e.target.value);
              }}
            />
          </div>

          <div className="lg:col-span-3">
            <Select
              label={t('cityLabel')}
              placeholder={t('allCities')}
              options={cityOptions}
              leftIcon={MapPin}
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>

          <div className="lg:col-span-2">
            <Select
              label={t('availabilityLabel')}
              placeholder=""
              options={[
                { value: 'all', label: t('allStatuses') },
                { value: 'available', label: t('availableNow') },
                { value: 'unavailable', label: t('unavailable') },
              ]}
              leftIcon={UserCheck}
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
            />
          </div>

          <div className="lg:col-span-2">
            <Select
              label={t('sortByLabel')}
              placeholder=""
              options={[
                { value: 'available', label: t('sortAvailableFirst') },
                { value: 'newest', label: t('sortNewestFirst') },
                { value: 'name', label: t('sortNameAZ') },
                { value: 'donations', label: t('sortMostDonations') },
              ]}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            />
          </div>
        </div>

        <div className="mt-4 space-y-3 border-t border-[#E5E7EB]/70 pt-4">
          {/* 8 Blood Group Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="me-1 text-xs font-semibold text-[#6B7280]">
              {t('bloodGroupLabel')}:
            </span>
            <button
              type="button"
              onClick={() => {
                setBloodGroup('');
                setCompatiblePatient('');
              }}
              className={`min-h-9 rounded-lg px-3 text-xs font-semibold transition-colors cursor-pointer ${
                !bloodGroup && !compatiblePatient
                  ? 'bg-[#DC2626] text-white'
                  : 'border border-[#E5E7EB] bg-[#F9FAFB] text-[#111827] hover:border-[#DC2626]/40'
              }`}
            >
              {t('allChip')}
            </button>
            {BLOOD_GROUPS.map((group) => (
              <button
                key={group}
                type="button"
                onClick={() => {
                  setCompatiblePatient('');
                  setBloodGroup((prev) => (prev === group ? '' : group));
                }}
                className={`min-h-9 min-w-10 rounded-lg px-3 text-xs font-bold transition-colors cursor-pointer ${
                  bloodGroup === group && !compatiblePatient
                    ? 'bg-[#DC2626] text-white shadow-xs'
                    : 'border border-[#E5E7EB] bg-[#F9FAFB] text-[#111827] hover:border-[#DC2626]/40 hover:bg-[#FEF2F2] hover:text-[#DC2626]'
                }`}
              >
                {group}
              </button>
            ))}

            <button
              type="button"
              onClick={() =>
                setAvailability((prev) =>
                  prev === 'available' ? 'all' : 'available'
                )
              }
              className={`ml-auto min-h-9 rounded-lg border px-3 text-xs font-semibold transition-colors cursor-pointer ${
                availability === 'available'
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                  : 'border-[#E5E7EB] bg-[#F9FAFB] text-[#111827] hover:border-emerald-300'
              }`}
            >
              ● {t('availableNowOnlyChip')}
            </button>
          </div>

          {compatiblePatient && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FEF2F2] px-3.5 py-2 text-xs text-[#DC2626]">
              <span>
                Showing donors compatible with patient{' '}
                <strong>{compatiblePatient}</strong> (
                {(BLOOD_COMPATIBILITY[compatiblePatient] || []).join(', ')})
              </span>
              <button
                type="button"
                onClick={() => setCompatiblePatient('')}
                className="font-bold underline cursor-pointer"
              >
                Clear compatibility filter
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <Text variant="caption" className="font-medium text-[#111827]">
                {donorsLoading
                  ? 'Loading donor directory...'
                  : totalResults === 0
                    ? '0 donors found'
                    : `Showing ${startIndex + 1}–${Math.min(
                        startIndex + PAGE_SIZE,
                        totalResults
                      )} of ${totalResults} ${totalResults === 1 ? 'donor' : 'donors'}`}
              </Text>
              {hasActiveFilters && <Badge variant="primary">Filtered</Badge>}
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

      {donorsLoading ? (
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
                onReport={handleReportDonor}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <nav
              aria-label="Donor directory pagination"
              className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E7EB] pt-6"
            >
              <Text variant="caption">
                {t('pageOf')} {safePage} {t('ofWord')} {totalPages}
              </Text>

              <div className="flex items-center gap-1.5">
                <Button
                  size="sm"
                  variant="outline"
                  leftIcon={ChevronLeft}
                  disabled={safePage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                >
                  {t('previousBtn')}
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
                  {t('nextBtn')}
                </Button>
              </div>
            </nav>
          )}
        </>
      ) : (
        <Card className="space-y-5 py-14 text-center">
          <Search className="mx-auto h-9 w-9 text-[#6B7280]" />
          <div className="space-y-1.5">
            <Heading as="h3" size="h4">
              {compatiblePatient
                ? `${t('noCompatibleFound')}${city ? ` in ${city}` : ''}`
                : `No ${bloodGroup ? `${bloodGroup} ` : ''}donors ${
                    city ? `in ${city}` : 'found yet'
                  }`}
            </Heading>
            <Text variant="muted" className="mx-auto max-w-md">
              {t('tryNearbyOrPost')}
            </Text>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {city &&
              nearbySuggestions.map((nearby) => (
                <Button
                  key={nearby}
                  size="sm"
                  variant="outline"
                  onClick={() => setCity(nearby)}
                >
                  Try {nearby}
                </Button>
              ))}
            <Link to="/requests">
              <Button size="sm" leftIcon={Plus}>
                {t('postUrgentRequestBtn')}
              </Button>
            </Link>
            {hasActiveFilters && (
              <Button
                size="sm"
                variant="ghost"
                leftIcon={RotateCcw}
                onClick={clearAllFilters}
              >
                {t('clearAllFilters')}
              </Button>
            )}
          </div>
        </Card>
      )}

      {/* Interactive Blood Compatibility Helper */}
      <BloodCompatibilityHelper
        selectedGroup={compatiblePatient || bloodGroup || 'A+'}
        onFilterGroup={(patientGroup) => {
          setBloodGroup('');
          setCompatiblePatient(patientGroup);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* View Profile Modal */}
      {profileModalDonor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/45 p-4 backdrop-blur-xs animate-[var(--animate-fade-in)]"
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
                    {profileModalDonor.is_demo && (
                      <span
                        className="inline-flex shrink-0 items-center rounded-md border border-amber-300 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-700"
                        title={t('demoDonorAlert')}
                      >
                        {t('demoBadge')}
                      </span>
                    )}
                    {profileModalDonor.verified && (
                      <CheckCircle2 className="h-4 w-4 text-[#DC2626]" />
                    )}
                  </div>
                  <Text variant="caption" className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {profileModalDonor.city}
                    {profileModalDonor.area_hospital
                      ? ` • ${profileModalDonor.area_hospital}`
                      : ''}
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
                <Badge
                  variant={
                    evaluateSmartAvailability(profileModalDonor).canDonate
                      ? 'success'
                      : 'neutral'
                  }
                  dot
                >
                  {evaluateSmartAvailability(profileModalDonor).canDonate
                    ? 'Available Now'
                    : evaluateSmartAvailability(profileModalDonor).availableAfterLabel
                      ? `Available after ${
                          evaluateSmartAvailability(profileModalDonor).availableAfterLabel
                        }`
                      : 'Unavailable'}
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

            {profileModalDonor.phone &&
            (profileModalDonor.contact_consent || isAuthenticated) ? (
              profileModalDonor.is_demo ? (
                <div className="flex flex-wrap justify-end gap-2">
                  <Button
                    size="sm"
                    leftIcon={Phone}
                    title={t('demoDonorAlert')}
                    onClick={() => window.alert(t('demoDonorAlert'))}
                  >
                    {t('callBtn')}
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    leftIcon={MessageCircle}
                    title={t('demoDonorAlert')}
                    onClick={() => window.alert(t('demoDonorAlert'))}
                  >
                    {t('whatsappBtn')}
                  </Button>
                </div>
              ) : (
                <div className="flex flex-wrap justify-end gap-2">
                  <a href={`tel:${profileModalDonor.phone}`}>
                    <Button size="sm" leftIcon={Phone}>
                      {t('callBtn')}
                    </Button>
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      profileModalDonor.phone,
                      `Assalam-o-Alaikum ${profileModalDonor.full_name}, I found your ${profileModalDonor.blood_group} profile on LifeDrop.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Button size="sm" variant="secondary" leftIcon={MessageCircle}>
                      {t('whatsappBtn')}
                    </Button>
                  </a>
                </div>
              )
            ) : (
              <div className="flex items-start gap-2.5 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3 text-xs text-[#6B7280]">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#6B7280]" />
                <span>
                  {profileModalDonor.phone
                    ? `Contact is masked (${maskPhone(
                        profileModalDonor.phone
                      )}). Sign in to view full contact details.`
                    : 'This donor has chosen not to share direct contact details publicly.'}
                </span>
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}
