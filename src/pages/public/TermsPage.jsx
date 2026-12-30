import React from 'react';
import { FileText } from 'lucide-react';
import { Card, Eyebrow, Heading, Text } from '../../components/common';

export function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-2">
        <Eyebrow icon={FileText}>Terms of Use</Eyebrow>
        <Heading as="h1" size="h2">
          LifeDrop Community Guidelines &amp; Terms
        </Heading>
        <Text variant="muted">
          Please read these terms before using the LifeDrop donor directory.
        </Text>
      </div>

      <Card className="space-y-4">
        <Heading as="h2" size="h4">
          1. Not a Medical or Emergency Service
        </Heading>
        <Text variant="muted">
          LifeDrop is a community-driven Blood Donor Availability Directory, not a
          hospital, blood bank, or emergency medical service. In a medical emergency,
          always contact your nearest hospital, licensed blood bank, or local emergency
          services.
        </Text>

        <Heading as="h2" size="h4">
          2. Voluntary &amp; Unpaid Donations Only
        </Heading>
        <Text variant="muted">
          All blood donations coordinated through LifeDrop must be strictly voluntary and
          unpaid. Commercial solicitation or sale of blood is prohibited and will result in
          immediate removal.
        </Text>

        <Heading as="h2" size="h4">
          3. Medical Screening
        </Heading>
        <Text variant="muted">
          Donors and recipients must follow all medical screening, cross-matching, and
          safety protocols conducted by licensed healthcare professionals at a certified
          blood bank or hospital.
        </Text>
      </Card>
    </div>
  );
}
