import React from 'react';
import { Calendar, CheckCircle2, Eye, MapPin, Phone } from 'lucide-react';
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
 * Reusable DonorCard displaying avatar, name, blood group badge, city,
 * availability status, View Profile button, and consent-gated View Contact button.
 */
export function DonorCard({ donor, onViewProfile, onViewContact, onContact }) {
  const handleContact = onViewContact || onContact;
  const canViewContact = Boolean(donor.contact_consent && donor.phone);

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
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FFF1F2] font-[var(--font-display)] text-sm font-bold text-[#D62839] border border-[#D62839]/15"
              >
                {getInitials(donor.full_name)}
              </div>
            )}

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <Heading as="h4" className="truncate text-base">
                  {donor.full_name}
                </Heading>
                {donor.verified && (
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#D62839]"
                    title="Verified Donor"
                  />
                )}
              </div>
              <Text variant="caption" className="mt-0.5 flex items-center gap-1 truncate">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#777777]" />
                <span className="truncate">{donor.city}</span>
              </Text>
            </div>
          </div>

          <Badge variant="solid" className="shrink-0 font-bold">
            {donor.blood_group}
          </Badge>
        </CardHeader>

        <CardBody className="space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <Badge variant={donor.availability ? 'success' : 'neutral'} dot>
              {donor.availability ? 'Available' : 'Unavailable'}
            </Badge>
            <Text variant="caption" className="font-medium">
              {donor.donations_count ?? 0}{' '}
              {(donor.donations_count ?? 0) === 1 ? 'donation' : 'donations'}
            </Text>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-[#F8F9FB] px-3 py-2">
            <span className="flex items-center gap-1.5 text-xs text-[#777777]">
              <Calendar className="h-3.5 w-3.5" />
              Last Donated
            </span>
            <span className="text-xs font-semibold text-[#202431]">
              {donor.last_donated || 'First-time donor'}
            </span>
          </div>
        </CardBody>
      </div>

      <CardFooter className="flex-wrap gap-2">
        <Button
          size="sm"
          variant="outline"
          leftIcon={Eye}
          onClick={() => onViewProfile?.(donor)}
          className="flex-1"
        >
          View Profile
        </Button>

        {canViewContact && (
          <Button
            size="sm"
            variant="primary"
            leftIcon={Phone}
            onClick={() => handleContact?.(donor)}
            className="flex-1"
          >
            View Contact
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
