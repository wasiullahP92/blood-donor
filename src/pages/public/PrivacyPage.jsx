import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { Card, Eyebrow, Heading, Text } from '../../components/common';

export function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-2">
        <Eyebrow icon={ShieldCheck}>Privacy Policy</Eyebrow>
        <Heading as="h1" size="h2">
          Your Privacy &amp; Contact Consent
        </Heading>
        <Text variant="muted">
          LifeDrop is designed to protect donor phone numbers and personal details.
        </Text>
      </div>

      <Card className="space-y-4">
        <Heading as="h2" size="h4">
          1. Contact Information Protection
        </Heading>
        <Text variant="muted">
          Donor phone numbers and email addresses are never exposed publicly unless the
          donor explicitly grants contact consent or the viewer is authenticated. Donors can
          withdraw consent at any time from their Profile page.
        </Text>

        <Heading as="h2" size="h4">
          2. Data Collected
        </Heading>
        <Text variant="muted">
          We collect only the information needed to operate the blood donor directory: name,
          blood group, city, optional area/hospital, contact phone, email, availability, and
          last donation date.
        </Text>

        <Heading as="h2" size="h4">
          3. No Third-Party Selling
        </Heading>
        <Text variant="muted">
          LifeDrop never sells, rents, or shares donor data with advertisers or paid
          third-party brokers.
        </Text>
      </Card>
    </div>
  );
}
