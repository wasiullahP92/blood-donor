import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Droplet,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
  X,
} from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import { BLOOD_GROUPS } from '../../data/mockDonors';
import {
  BLOOD_COMPATIBILITY,
  buildWhatsAppUrl,
  evaluateSmartAvailability,
  maskPhone,
  PAKISTANI_CITIES,
} from '../../utils/donorUtils';
import { Badge, Button, Card, Heading, Input, Select, Text } from './index';

/**
 * 3-Step <30-second Emergency Mode modal:
 * Step 1: Select patient blood group
 * Step 2: Select city & hospital
 * Step 3: View compatible available donors + post urgent request + WhatsApp share
 */
export function EmergencyModal({ isOpen, onClose }) {
  const { donors, isAuthenticated, addBloodRequest } = useAppContext();
  const { t } = useLanguage();

  const [step, setStep] = useState(1);
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [city, setCity] = useState('Peshawar');
  const [hospital, setHospital] = useState('');
  const [patientName, setPatientName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [posting, setPosting] = useState(false);
  const [posted, setPosted] = useState(false);

  const compatibleGroups = BLOOD_COMPATIBILITY[bloodGroup] || [bloodGroup];

  const matchingDonors = useMemo(() => {
    return donors.filter((d) => {
      const { canDonate } = evaluateSmartAvailability(d);
      return (
        canDonate &&
        compatibleGroups.includes(d.blood_group) &&
        d.city?.toLowerCase() === city.toLowerCase()
      );
    });
  }, [donors, compatibleGroups, city]);

  if (!isOpen) return null;

  const shareText = `URGENT BLOOD NEEDED (${bloodGroup}) in ${city}${
    hospital ? ` at ${hospital}` : ''
  }. Please check LifeDrop directory or contact ${contactPhone || 'family'}: ${
    window.location.origin
  }/requests`;

  const handleQuickPost = async (e) => {
    e.preventDefault();
    if (!contactPhone.trim()) return;
    setPosting(true);
    try {
      await addBloodRequest({
        patient_name: patientName.trim() || 'Urgent Patient',
        blood_group: bloodGroup,
        units: 1,
        hospital: hospital.trim() || `${city} Hospital`,
        city,
        urgency: 'Critical',
        deadline: new Date(Date.now() + 8 * 3600 * 1000).toISOString(),
        contact_phone: contactPhone.trim(),
        notes: 'Posted via LifeDrop Emergency Mode.',
      });
      setPosted(true);
    } finally {
      setPosting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/60 p-4 backdrop-blur-xs animate-[var(--animate-fade-in)]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="emergency-mode-title"
    >
      <Card className="max-h-[92vh] w-full max-w-xl overflow-y-auto space-y-5 border-[#DC2626]/30">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#E5E7EB] pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DC2626] text-white">
              <AlertTriangle className="h-5 w-5" />
            </span>
            <div>
              <Heading as="h2" size="h4" id="emergency-mode-title">
                {t('urgentBtn')}
              </Heading>
              <Text variant="caption">
                Step {step} of 3 &bull; Fast donor &amp; request workflow
              </Text>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#6B7280] hover:bg-[#F3F4F6] cursor-pointer"
            aria-label="Close emergency mode"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Stepper */}
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1.5 rounded-full transition-colors ${
                step >= s ? 'bg-[#DC2626]' : 'bg-[#E5E7EB]'
              }`}
            />
          ))}
        </div>

        {/* Step 1: Select Blood Group */}
        {step === 1 && (
          <div className="space-y-4">
            <Heading as="h3" size="h4">
              {t('emergencyStep1')}
            </Heading>
            <div className="grid grid-cols-4 gap-2.5">
              {BLOOD_GROUPS.map((group) => (
                <button
                  key={group}
                  type="button"
                  onClick={() => setBloodGroup(group)}
                  className={`min-h-12 rounded-xl border text-sm font-extrabold transition-all cursor-pointer ${
                    bloodGroup === group
                      ? 'border-[#DC2626] bg-[#DC2626] text-white shadow-sm'
                      : 'border-[#E5E7EB] bg-[#F9FAFB] text-[#111827] hover:border-[#DC2626]/40'
                  }`}
                >
                  {group}
                </button>
              ))}
            </div>
            <p className="text-xs text-[#6B7280]">
              Compatible donor groups for <strong>{bloodGroup}</strong>:{' '}
              {compatibleGroups.join(', ')}
            </p>
            <Button fullWidth size="lg" rightIcon={ArrowRight} onClick={() => setStep(2)}>
              {t('nextCityBtn')}
            </Button>
          </div>
        )}

        {/* Step 2: Select City & Hospital */}
        {step === 2 && (
          <div className="space-y-4">
            <Heading as="h3" size="h4">
              {t('emergencyStep2')}
            </Heading>
            <Select
              label="City"
              placeholder=""
              options={PAKISTANI_CITIES}
              leftIcon={MapPin}
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
            <Input
              label="Hospital Name (Optional)"
              placeholder="e.g. Lady Reading Hospital, PIMS..."
              value={hospital}
              onChange={(e) => setHospital(e.target.value)}
            />
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(1)}>
                {t('backBtn')}
              </Button>
              <Button
                fullWidth
                size="lg"
                rightIcon={ArrowRight}
                onClick={() => setStep(3)}
              >
                {t('showDonorsBtn')}
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Compatible Donors + Post Request + WhatsApp Share */}
        {step === 3 && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <Heading as="h3" size="h4">
                {t('emergencyStep3')} {city}
              </Heading>
              <Badge variant="solid">{matchingDonors.length} Ready</Badge>
            </div>

            {matchingDonors.length > 0 ? (
              <div className="max-h-52 space-y-2.5 overflow-y-auto pr-1">
                {matchingDonors.map((d) => {
                  const showContact = isAuthenticated || d.contact_consent;
                  return (
                    <div
                      key={d.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FEF2F2] font-bold text-xs text-[#DC2626]">
                          {d.blood_group}
                        </span>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <p className="text-sm font-semibold text-[#111827]">
                              {d.full_name}
                            </p>
                            {d.is_demo && (
                              <span
                                className="inline-flex shrink-0 items-center rounded-md border border-amber-300 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-700"
                                title={t('demoDonorAlert')}
                              >
                                {t('demoBadge')}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#6B7280]">
                            {d.area_hospital || d.city}
                          </p>
                        </div>
                      </div>

                      {showContact && d.phone ? (
                        d.is_demo ? (
                          <div className="flex items-center gap-1.5">
                            <Button
                              size="sm"
                              variant="outline"
                              leftIcon={Phone}
                              title={t('demoDonorAlert')}
                              onClick={() => window.alert(t('demoDonorAlert'))}
                            >
                              {t('callBtn')}
                            </Button>
                            <Button
                              size="sm"
                              leftIcon={MessageCircle}
                              title={t('demoDonorAlert')}
                              onClick={() => window.alert(t('demoDonorAlert'))}
                            >
                              {t('whatsappBtn')}
                            </Button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5">
                            <a href={`tel:${d.phone}`}>
                              <Button size="sm" variant="outline" leftIcon={Phone}>
                                {t('callBtn')}
                              </Button>
                            </a>
                            <a
                              href={buildWhatsAppUrl(
                                d.phone,
                                `Assalam-o-Alaikum ${d.full_name}, we urgently need ${bloodGroup} blood in ${city}${
                                  hospital ? ` at ${hospital}` : ''
                                }.`
                              )}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <Button size="sm" leftIcon={MessageCircle}>
                                {t('whatsappBtn')}
                              </Button>
                            </a>
                          </div>
                        )
                      ) : (
                        <span className="text-xs text-[#6B7280]">
                          {maskPhone(d.phone)} (Sign in)
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4 text-center text-sm text-[#6B7280]">
                No compatible available donors listed in {city} right now. Post an urgent
                request below or share on WhatsApp.
              </div>
            )}

            {/* Quick Urgent Request Form */}
            {posted ? (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm font-medium text-emerald-800">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>
                  Urgent request posted to the{' '}
                  <Link
                    to="/requests"
                    onClick={onClose}
                    className="underline font-semibold"
                  >
                    Urgent Request Board
                  </Link>
                  !
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleQuickPost}
                className="space-y-3 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-4"
              >
                <p className="text-xs font-bold uppercase tracking-wide text-[#DC2626]">
                  Post Urgent Blood Request
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Input
                    placeholder="Patient / Attendant Name"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                  />
                  <Input
                    placeholder="Contact Phone / WhatsApp *"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    required
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button type="submit" size="sm" loading={posting} leftIcon={Droplet}>
                    Post Urgent Request
                  </Button>
                  <a
                    href={buildWhatsAppUrl('', shareText)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Button type="button" size="sm" variant="outline" leftIcon={Share2}>
                      {t('shareWhatsAppBtn')}
                    </Button>
                  </a>
                </div>
              </form>
            )}

            <div className="flex items-center justify-between border-t border-[#E5E7EB] pt-3">
              <Button variant="ghost" size="sm" onClick={() => setStep(2)}>
                Back
              </Button>
              <Text variant="caption" className="text-right">
                Also contact your nearest hospital or blood bank in an emergency.
              </Text>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
