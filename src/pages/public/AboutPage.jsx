import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Droplet,
  Eye,
  Heart,
  MapPin,
  Search,
  ShieldCheck,
  Target,
  UserPlus,
} from 'lucide-react';
import { Button, Card, Eyebrow, Heading, Text } from '../../components/common';

const DIRECTORY_STEPS = [
  {
    step: '01',
    title: 'Search by Blood Group & City',
    description:
      'Use filters on the Find Donors page to narrow down registered donors in your city.',
    icon: Search,
  },
  {
    step: '02',
    title: 'Check Availability & Consent',
    description:
      'View real-time availability badges and contact details shared with explicit donor consent.',
    icon: ShieldCheck,
  },
  {
    step: '03',
    title: 'Connect Directly',
    description:
      'Reach out to available donors using their listed phone number or email.',
    icon: MapPin,
  },
];

const REGISTRATION_STEPS = [
  'Create your free LifeDrop user account or go directly to Register as Donor.',
  'Provide your blood group, city, contact info, and current availability status.',
  'Choose whether to display your contact details publicly—and update or withdraw consent anytime.',
];

export function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-12 sm:px-6 lg:px-8">
      {/* Project Introduction */}
      <section className="mx-auto max-w-3xl space-y-4 text-center">
        <Eyebrow icon={Heart}>About LifeDrop</Eyebrow>
        <Heading as="h1" size="h1">
          Connecting communities through a{' '}
          <span className="text-[#D62839]">simple donor directory</span>
        </Heading>
        <Text variant="lead">
          LifeDrop is a community-driven Blood Donor Availability Directory built to make
          finding compatible, available blood donors straightforward, transparent, and
          respectful of donor privacy.
        </Text>
      </section>

      {/* Mission & Vision Cards */}
      <section className="grid gap-6 md:grid-cols-2">
        <Card variant="interactive" className="space-y-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF1F2] text-[#D62839]">
            <Target className="h-5 w-5" />
          </span>
          <Heading as="h2" size="h3">
            Our Mission
          </Heading>
          <Text variant="muted">
            To provide an accessible, organized, and privacy-conscious directory where
            voluntary blood donors can share their availability and communities can find
            compatible donors without friction.
          </Text>
        </Card>

        <Card variant="tinted" className="space-y-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#D62839] shadow-xs">
            <Compass className="h-5 w-5" />
          </span>
          <Heading as="h2" size="h3">
            Our Vision
          </Heading>
          <Text variant="muted">
            A connected network of cities where every voluntary donor is easy to reach when
            available, and every donor remains in full control of their personal information
            and consent.
          </Text>
        </Card>
      </section>

      {/* How the Directory Works */}
      <section className="space-y-8">
        <div className="max-w-2xl space-y-2">
          <Eyebrow icon={Eye}>How It Works</Eyebrow>
          <Heading as="h2">How the LifeDrop directory works</Heading>
          <Text variant="muted">
            Designed for clarity so visitors can find donors in just a few clicks.
          </Text>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {DIRECTORY_STEPS.map(({ step, title, description, icon: Icon }) => (
            <Card key={step} variant="interactive" className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF1F2] text-[#D62839]">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-[var(--font-display)] text-2xl font-extrabold text-[#D62839]/25">
                  {step}
                </span>
              </div>
              <Heading as="h3" size="h4">
                {title}
              </Heading>
              <Text variant="muted">{description}</Text>
            </Card>
          ))}
        </div>
      </section>

      {/* How to Register as a Donor */}
      <section>
        <Card className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <Eyebrow icon={Droplet}>Join the Directory</Eyebrow>
            <Heading as="h2" size="h3">
              How to register as a donor
            </Heading>
            <ol className="space-y-3 pt-1">
              {REGISTRATION_STEPS.map((item, idx) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#777777]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FFF1F2] text-xs font-bold text-[#D62839]">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
            <Link to="/become-donor" className="w-full sm:w-auto">
              <Button size="lg" fullWidth leftIcon={UserPlus}>
                Register as a Donor
              </Button>
            </Link>
            <Link to="/donors" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" fullWidth rightIcon={ArrowRight}>
                Find Blood Donors
              </Button>
            </Link>
          </div>
        </Card>
      </section>
    </div>
  );
}
