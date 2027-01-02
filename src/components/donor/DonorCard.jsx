import React from 'react';
import {
  Calendar,
  CheckCircle2,
  Eye,
  Flag,
  Lock,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import {
  buildWhatsAppUrl,
  evaluateSmartAvailability,
  maskPhone,
} from '../../utils/donorUtils';
import { Badge, Button, Card, CardBody, CardFooter, CardHeader, Heading, Text } from '../common';

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

/**
 * Reusable DonorCard with smart 3-month availability, privacy-protected contact,
 * one-tap Call + WhatsApp buttons, and Report option.
 */
export function DonorCard({ donor, onViewProfile, onReport }) {
  const { isAuthenticated } = useAppContext();
  const { t } = useLanguage();
  const { canDonate, availableAfterLabel } = evaluateSmartAvailability(donor);

  // Privacy rule: reveal full phone only when donor gave consent OR viewer is signed in
  const canRevealPhone = Boolean(donor.phone && (donor.contact_consent || isAuthenticated));

  const whatsappText = `Assalam-o-Alaikum ${donor.full_name}, I found your ${donor.blood_group} profile on LifeDrop (${donor.city}). Are you available to donate blood?`;

  return (
    <Card variant="interactive" className="flex h-full flex-col justify-between">
      <div>
        <CardHeader>
          <div className="flex items-center gap-3 min-w-0">
            {donor.profile_image ? (
              <img
                src={donor.profile_image}
                alt={donor.full_name}
                className="h-12 w-12 shrink-0 rounded-full object-cover border border-[#E5E7EB]"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FEF2F2] font-[var(--font-display)] text-sm font-bold text-[#DC2626] border border-[#DC2626]/15"
              >
                {getInitials(donor.full_name)}
              </div>
            )}

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <Heading as="h4" className="truncate text-base">
                  {donor.full_name}
                </Heading>
                {donor.is_demo && (
                  <span
                    className="inline-flex shrink-0 items-center rounded-md border border-amber-300 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-700"
                    title={t('demoDonorAlert')}
                  >
                    {t('demoBadge')}
                  </span>
                )}
                {donor.verified && (
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#DC2626]"
                    title="Admin Verified Donor"
                  />
                )}
              </div>
              <Text variant="caption" className="mt-0.5 flex items-center gap-1 truncate">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#6B7280]" />
                <span className="truncate">
                  {donor.city}
                  {donor.area_hospital ? ` • ${donor.area_hospital}` : ''}
                </span>
              </Text>
            </div>
          </div>

          <Badge variant="solid" className="shrink-0 px-3 py-1 text-sm font-extrabold shadow-xs">
            {donor.blood_group}
          </Badge>
        </CardHeader>

        <CardBody className="space-y-3 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {canDonate ? (
              <Badge variant="success" dot>
                {t('availableNow')}
              </Badge>
            ) : availableAfterLabel ? (
              <Badge variant="warning" dot>
                {t('availableAfter')} {availableAfterLabel}
              </Badge>
            ) : (
              <Badge variant="neutral" dot>
                {t('unavailable')}
              </Badge>
            )}

            <Text variant="caption" className="font-medium">
              {donor.donations_count ?? 0}{' '}
              {(donor.donations_count ?? 0) === 1
                ? t('donationWord')
                : t('donationsWord')}
            </Text>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-[#F9FAFB] px-3.5 py-2.5 border border-[#E5E7EB]/60">
            <span className="flex items-center gap-1.5 text-xs text-[#6B7280]">
              <Calendar className="h-3.5 w-3.5" />
              {t('lastDonated')}
            </span>
            <span className="text-xs font-semibold text-[#111827]">
              {donor.last_donated || t('firstTimeDonor')}
            </span>
          </div>

          {!canRevealPhone && (
            <div className="flex items-center gap-1.5 text-[11px] text-[#6B7280]">
              <Lock className="h-3 w-3 shrink-0" />
              <span>
                {donor.phone
                  ? `${maskPhone(donor.phone)} • ${t('signInToView')}`
                  : t('contactHidden')}
              </span>
            </div>
          )}
        </CardBody>
      </div>

      <CardFooter className="flex-wrap gap-2">
        {canRevealPhone ? (
          donor.is_demo ? (
            <>
              <Button
                size="sm"
                variant="primary"
                leftIcon={Phone}
                className="flex-1 min-w-[92px]"
                title={t('demoDonorAlert')}
                onClick={() => window.alert(t('demoDonorAlert'))}
              >
                {t('callBtn')}
              </Button>
              <Button
                size="sm"
                variant="secondary"
                leftIcon={MessageCircle}
                className="flex-1 min-w-[106px]"
                title={t('demoDonorAlert')}
                onClick={() => window.alert(t('demoDonorAlert'))}
              >
                {t('whatsappBtn')}
              </Button>
            </>
          ) : (
            <>
              <a href={`tel:${donor.phone}`} className="flex-1 min-w-[92px]">
                <Button size="sm" variant="primary" fullWidth leftIcon={Phone}>
                  {t('callBtn')}
                </Button>
              </a>
              <a
                href={buildWhatsAppUrl(donor.phone, whatsappText)}
                target="_blank"
                rel="noreferrer"
                className="flex-1 min-w-[106px]"
              >
                <Button size="sm" variant="secondary" fullWidth leftIcon={MessageCircle}>
                  {t('whatsappBtn')}
                </Button>
              </a>
            </>
          )
        ) : (
          <Button
            size="sm"
            variant="outline"
            leftIcon={Eye}
            onClick={() => onViewProfile?.(donor)}
            className="flex-1"
          >
            {t('viewProfileBtn')}
          </Button>
        )}

        {onReport && (
          <button
            type="button"
            onClick={() => onReport(donor)}
            title="Report donor listing"
            aria-label={`Report ${donor.full_name}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] text-[#6B7280] hover:border-[#DC2626]/40 hover:text-[#DC2626] cursor-pointer"
          >
            <Flag className="h-3.5 w-3.5" />
          </button>
        )}
      </CardFooter>
    </Card>
  );
}
