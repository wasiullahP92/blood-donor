import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Droplet,
  Flag,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Share2,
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
import { findMatchingDonorsForRequest, submitSafetyReport } from '../../services/requestService';
import { BLOOD_COMPATIBILITY, buildWhatsAppUrl, PAKISTANI_CITIES } from '../../utils/donorUtils';

function getTimeRemaining(deadlineIso) {
  const diffMs = new Date(deadlineIso).getTime() - Date.now();
  if (Number.isNaN(diffMs) || diffMs <= 0) return 'Deadline passed';
  const hours = Math.floor(diffMs / 3600000);
  const mins = Math.floor((diffMs % 3600000) / 60000);
  if (hours >= 24) return `${Math.floor(hours / 24)}d ${hours % 24}h left`;
  return `${hours}h ${mins}m left`;
}

export function UrgentRequestsPage() {
  const { requests, donors, currentDonor, addBloodRequest } = useAppContext();
  const { t } = useLanguage();

  const [cityFilter, setCityFilter] = useState('');
  const [groupFilter, setGroupFilter] = useState('');
  const [showPostForm, setShowPostForm] = useState(false);
  const [posting, setPosting] = useState(false);
  const [toast, setToast] = useState('');

  const [form, setForm] = useState({
    patient_name: '',
    blood_group: 'O+',
    units: 1,
    hospital: '',
    city: 'Peshawar',
    urgency: 'Critical',
    hoursUntilDeadline: 12,
    contact_phone: '',
    notes: '',
  });

  // Sort urgent/critical first, then newest
  const sortedRequests = useMemo(() => {
    const rank = { Critical: 0, Urgent: 1, Normal: 2 };
    return requests
      .filter((r) => {
        const matchCity = !cityFilter || r.city === cityFilter;
        const matchGroup = !groupFilter || r.blood_group === groupFilter;
        return matchCity && matchGroup;
      })
      .sort((a, b) => {
        if (a.status !== b.status) return a.status === 'Open' ? -1 : 1;
        return (rank[a.urgency] ?? 2) - (rank[b.urgency] ?? 2);
      });
  }, [requests, cityFilter, groupFilter]);

  const handleSubmitRequest = async (e) => {
    e.preventDefault();
    if (!form.patient_name.trim() || !form.hospital.trim() || !form.contact_phone.trim()) {
      return;
    }

    setPosting(true);
    try {
      const deadline = new Date(
        Date.now() + Number(form.hoursUntilDeadline || 12) * 3600 * 1000
      ).toISOString();

      const created = await addBloodRequest({
        patient_name: form.patient_name.trim(),
        blood_group: form.blood_group,
        units: Number(form.units) || 1,
        hospital: form.hospital.trim(),
        city: form.city,
        urgency: form.urgency,
        deadline,
        contact_phone: form.contact_phone.trim(),
        notes: form.notes.trim(),
      });

      const matches = findMatchingDonorsForRequest(created, donors);
      setToast(
        `Request posted! ${matches.length} compatible available donor(s) found in ${created.city}.`
      );
      setShowPostForm(false);
      setForm({
        patient_name: '',
        blood_group: 'O+',
        units: 1,
        hospital: '',
        city: 'Peshawar',
        urgency: 'Critical',
        hoursUntilDeadline: 12,
        contact_phone: '',
        notes: '',
      });
    } finally {
      setPosting(false);
    }
  };

  const handleReport = async (reqItem) => {
    await submitSafetyReport({
      target_type: 'request',
      target_id: reqItem.id,
      reason: 'Reported by visitor for review',
    });
    setToast('Thank you. This request has been flagged for admin review.');
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <Eyebrow icon={AlertTriangle}>{t('navRequests')}</Eyebrow>
          <Heading as="h1" size="h2">
            {t('requestsPageTitle')}
          </Heading>
          <Text variant="muted" className="max-w-2xl">
            {t('requestsPageSubtitle')}
          </Text>
        </div>

        <Button leftIcon={Plus} onClick={() => setShowPostForm((p) => !p)}>
          {showPostForm ? 'Close Form' : t('postUrgentRequestBtn')}
        </Button>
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

      {/* Post New Request Form */}
      {showPostForm && (
        <Card className="border-[#DC2626]/25 animate-[var(--animate-slide-up)]">
          <Heading as="h2" size="h4" className="mb-4">
            Post a Blood Request
          </Heading>
          <form onSubmit={handleSubmitRequest} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Patient / Attendant Name"
                placeholder="e.g. Tariq Mahmood"
                value={form.patient_name}
                onChange={(e) => setForm((p) => ({ ...p, patient_name: e.target.value }))}
                required
              />
              <Input
                label="Contact Phone / WhatsApp"
                placeholder="+92 300 5550188"
                value={form.contact_phone}
                onChange={(e) => setForm((p) => ({ ...p, contact_phone: e.target.value }))}
                required
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-4">
              <Select
                label="Blood Group"
                placeholder=""
                options={BLOOD_GROUPS}
                value={form.blood_group}
                onChange={(e) => setForm((p) => ({ ...p, blood_group: e.target.value }))}
              />
              <Input
                label="Units Needed"
                type="number"
                min={1}
                max={20}
                value={form.units}
                onChange={(e) => setForm((p) => ({ ...p, units: e.target.value }))}
              />
              <Select
                label="City"
                placeholder=""
                options={PAKISTANI_CITIES}
                value={form.city}
                onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
              />
              <Select
                label="Urgency"
                placeholder=""
                options={['Critical', 'Urgent', 'Normal']}
                value={form.urgency}
                onChange={(e) => setForm((p) => ({ ...p, urgency: e.target.value }))}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Hospital Name"
                placeholder="e.g. Lady Reading Hospital"
                value={form.hospital}
                onChange={(e) => setForm((p) => ({ ...p, hospital: e.target.value }))}
                required
              />
              <Select
                label="Needed Within"
                placeholder=""
                options={[
                  { value: 4, label: '4 Hours' },
                  { value: 12, label: '12 Hours' },
                  { value: 24, label: '24 Hours' },
                  { value: 48, label: '48 Hours' },
                ]}
                value={form.hoursUntilDeadline}
                onChange={(e) =>
                  setForm((p) => ({ ...p, hoursUntilDeadline: e.target.value }))
                }
              />
            </div>

            <Textarea
              label="Notes (Ward, Blood Bank Desk, etc.)"
              rows={2}
              value={form.notes}
              onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
            />

            <div className="flex justify-end gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowPostForm(false)}
              >
                Cancel
              </Button>
              <Button type="submit" loading={posting} leftIcon={Droplet}>
                Publish Request
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Filters */}
      <Card>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Select
            label="Filter by Blood Group"
            placeholder="All Blood Groups"
            options={BLOOD_GROUPS}
            value={groupFilter}
            onChange={(e) => setGroupFilter(e.target.value)}
          />
          <Select
            label="Filter by City"
            placeholder="All Cities"
            options={PAKISTANI_CITIES}
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
          />
          <div className="flex items-end">
            <Text variant="caption" className="font-medium">
              {sortedRequests.length} request(s) shown
            </Text>
          </div>
        </div>
      </Card>

      {/* Requests List or Friendly Empty State */}
      {sortedRequests.length === 0 ? (
        <Card className="space-y-4 py-14 text-center">
          <Droplet className="mx-auto h-10 w-10 text-[#DC2626]" />
          <div className="space-y-1.5">
            <Heading as="h3" size="h4">
              {requests.length === 0
                ? t('noRequestsAlhamdulillah')
                : `No ${groupFilter ? `${groupFilter} ` : ''}requests ${
                    cityFilter ? `in ${cityFilter}` : ''
                  } — try another city.`}
            </Heading>
            <Text variant="muted" className="mx-auto max-w-md">
              {requests.length === 0
                ? 'If someone you know needs blood, post an urgent request so compatible donors can respond.'
                : t('noRequestsFiltered')}
            </Text>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            {(cityFilter || groupFilter) && (
              <Button
                variant="outline"
                onClick={() => {
                  setCityFilter('');
                  setGroupFilter('');
                }}
              >
                {t('clearAllFilters')}
              </Button>
            )}
            <Button leftIcon={Plus} onClick={() => setShowPostForm(true)}>
              {t('postUrgentRequestBtn')}
            </Button>
          </div>
        </Card>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
        {sortedRequests.map((req) => {
          const isDonorMatch =
            currentDonor &&
            (BLOOD_COMPATIBILITY[req.blood_group] || [req.blood_group]).includes(
              currentDonor.blood_group
            ) &&
            currentDonor.city?.toLowerCase() === req.city?.toLowerCase();

          const shareMessage = `*${req.urgency.toUpperCase()} BLOOD REQUEST*\nBlood Group: ${
            req.blood_group
          } (${req.units} unit${req.units > 1 ? 's' : ''})\nHospital: ${
            req.hospital
          }, ${req.city}\nContact: ${req.contact_phone}\nVia LifeDrop: ${
            window.location.origin
          }/requests`;

          return (
            <Card
              key={req.id}
              variant="interactive"
              className={`space-y-4 ${
                isDonorMatch ? 'ring-2 ring-[#DC2626] border-[#DC2626]' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DC2626] font-[var(--font-display)] text-lg font-extrabold text-white">
                    {req.blood_group}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Heading as="h3" size="h4">
                        {req.patient_name}
                      </Heading>
                      {req.is_demo && (
                        <span
                          className="inline-flex shrink-0 items-center rounded-md border border-amber-300 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-700"
                          title={t('demoRequestAlert')}
                        >
                          {t('demoBadge')}
                        </span>
                      )}
                      {(req.urgency === 'Critical' || req.urgency === 'Urgent') && (
                        <Badge variant="solid">URGENT</Badge>
                      )}
                    </div>
                    <Text variant="caption" className="mt-0.5 flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {req.hospital}, {req.city}
                    </Text>
                  </div>
                </div>

                <Badge variant={req.status === 'Open' ? 'warning' : 'success'} dot>
                  {req.status}
                </Badge>
              </div>

              {isDonorMatch && (
                <div className="rounded-xl bg-[#FEF2F2] px-3 py-2 text-xs font-semibold text-[#DC2626]">
                  Matches your blood group ({currentDonor.blood_group}) and city (
                  {currentDonor.city})!
                </div>
              )}

              {req.notes && <Text variant="muted">{req.notes}</Text>}

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F9FAFB] px-3.5 py-2.5 text-xs">
                <span className="font-semibold text-[#111827]">
                  {req.units} unit(s) needed
                </span>
                <span className="flex items-center gap-1 text-[#DC2626] font-semibold">
                  <Clock className="h-3.5 w-3.5" />
                  {getTimeRemaining(req.deadline)}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-[#E5E7EB] pt-3">
                {req.is_demo ? (
                  <>
                    <Button
                      size="sm"
                      leftIcon={Phone}
                      title={t('demoRequestAlert')}
                      onClick={() => window.alert(t('demoRequestAlert'))}
                    >
                      {t('callBtn')}
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      leftIcon={MessageCircle}
                      title={t('demoRequestAlert')}
                      onClick={() => window.alert(t('demoRequestAlert'))}
                    >
                      {t('whatsappBtn')}
                    </Button>
                  </>
                ) : (
                  <>
                    <a href={`tel:${req.contact_phone}`}>
                      <Button size="sm" leftIcon={Phone}>
                        {t('callBtn')}
                      </Button>
                    </a>
                    <a
                      href={buildWhatsAppUrl(req.contact_phone, shareMessage)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Button size="sm" variant="secondary" leftIcon={MessageCircle}>
                        {t('whatsappBtn')}
                      </Button>
                    </a>
                  </>
                )}
                <a
                  href={buildWhatsAppUrl('', shareMessage)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Button size="sm" variant="outline" leftIcon={Share2}>
                    Share
                  </Button>
                </a>
                <button
                  type="button"
                  onClick={() => handleReport(req)}
                  title="Report request"
                  className="ml-auto inline-flex items-center gap-1 text-xs text-[#6B7280] hover:text-[#DC2626] cursor-pointer"
                >
                  <Flag className="h-3.5 w-3.5" />
                  Report
                </button>
              </div>
            </Card>
          );
        })}
        </div>
      )}
    </div>
  );
}
