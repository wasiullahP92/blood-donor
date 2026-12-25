import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Droplet,
  HeartHandshake,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { Badge, Button, Card, Eyebrow, Heading, Text } from '../../components/common';
import { InfiniteMarquee, ScrollReveal, SplitText } from '../../components/animations';
import { DonorCard } from '../../components/donor/DonorCard';
import { BloodDonationIllustration } from '../../components/home/BloodDonationIllustration';
import { FaqSection } from '../../components/home/FaqSection';
import { useAppContext } from '../../context/AppContext';
import { BLOOD_GROUPS } from '../../data/mockDonors';

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Search Your City & Group',
    description:
      'Filter the directory by blood group and city to quickly see matching donors nearby.',
    icon: Search,
  },
  {
    step: '02',
    title: 'Review Availability',
    description:
      'Check each donor’s live availability badge, verification status, and last donation date.',
    icon: Clock,
  },
  {
    step: '03',
    title: 'Connect Directly',
    description:
      'Reach out to available donors using their listed contact details to coordinate.',
    icon: Phone,
  },
];

const WHY_CHOOSE = [
  {
    title: 'Simple & Accessible',
    description:
      'Designed so anyone can search and find compatible donors in seconds without clutter.',
    icon: Sparkles,
  },
  {
    title: 'Verified Profiles',
    description:
      'Directory administrators review donor listings to keep community records trustworthy.',
    icon: ShieldCheck,
  },
  {
    title: 'Live Availability',
    description:
      'Clear availability indicators help you focus on donors who are ready to donate.',
    icon: CheckCircle2,
  },
  {
    title: 'Free & Community-First',
    description:
      'Built purely as an open public directory—free to browse and free to join.',
    icon: HeartHandshake,
  },
];

export function HomePage() {
  const { donors, stats } = useAppContext();
  const [selectedDonor, setSelectedDonor] = useState(null);

  const featuredDonors = donors.filter((d) => d.availability).slice(0, 3);

  const statItems = [
    {
      label: 'Total Registered Donors',
      value: stats.totalDonors,
      icon: Users,
      note: 'Across all blood groups',
    },
    {
      label: 'Available Donors',
      value: stats.availableDonors,
      icon: Droplet,
      note: 'Currently ready to donate',
    },
    {
      label: 'Cities Covered',
      value: stats.citiesCovered,
      icon: MapPin,
      note: 'Active local communities',
    },
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E5E7EB]/70 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6 animate-[var(--animate-slide-up)]">
              <Eyebrow icon={Droplet}>Community Blood Donor Directory</Eyebrow>

              <Heading as="h1" size="h1">
                <SplitText
                  text="Every Donor Makes a Difference."
                  highlightWord="Difference"
                />
              </Heading>

              <Text variant="lead" className="max-w-xl">
                Connect with registered blood donors in your city through a simple and
                accessible directory.
              </Text>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link to="/donors">
                  <Button size="lg" rightIcon={ArrowRight}>
                    Find Blood Donors
                  </Button>
                </Link>
                <Link to="/become-donor">
                  <Button size="lg" variant="secondary" leftIcon={UserPlus}>
                    Become a Donor
                  </Button>
                </Link>
              </div>

              {/* Quick Blood Group Pills */}
              <div className="pt-2">
                <Text variant="caption" className="mb-2.5 block font-semibold text-[#202431]">
                  Browse by blood group:
                </Text>
                <div className="flex flex-wrap gap-2">
                  {BLOOD_GROUPS.map((group) => (
                    <Link
                      key={group}
                      to={`/donors?group=${encodeURIComponent(group)}`}
                      className="rounded-lg border border-[#E5E7EB] bg-[#F8F9FB] px-3 py-1.5 text-xs font-bold text-[#202431] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#D62839]/50 hover:bg-[#FFF1F2] hover:text-[#D62839]"
                    >
                      {group}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Blood Donation Illustration (Image Reveal + 3D Parallax) */}
            <div className="lg:col-span-6">
              <ScrollReveal variant="image" delay={120}>
                <BloodDonationIllustration />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Infinite Marquee Strip */}
      <div className="-mt-20">
        <InfiniteMarquee donors={donors} />
      </div>

      {/* 2. Directory Statistics */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-3">
          {statItems.map(({ label, value, icon: Icon, note }, idx) => (
            <ScrollReveal key={label} delay={idx * 90}>
              <Card
                variant="interactive"
                className="flex items-center justify-between gap-4"
              >
                <div>
                  <Text variant="caption" className="font-semibold uppercase tracking-wide">
                    {label}
                  </Text>
                  <p className="mt-1 font-[var(--font-display)] text-3xl font-extrabold text-[#202431]">
                    {value}
                  </p>
                  <Text variant="caption" className="mt-0.5">
                    {note}
                  </Text>
                </div>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF1F2] text-[#D62839]">
                  <Icon className="h-6 w-6" />
                </span>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 3. How It Works (Scrollytelling + Stacking Cards) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-3 lg:sticky lg:top-24 lg:col-span-5">
            <Eyebrow>How It Works</Eyebrow>
            <Heading as="h2">Find a donor in three simple steps</Heading>
            <Text variant="muted">
              No complex forms or barriers—just a clear directory built for fast
              discovery. Scroll through each step to see how LifeDrop connects communities.
            </Text>
          </div>

          <div className="space-y-5 lg:col-span-7">
            {HOW_IT_WORKS.map(({ step, title, description, icon: Icon }, idx) => (
              <ScrollReveal key={step} delay={idx * 100}>
                <Card
                  variant="interactive"
                  className="lg:sticky space-y-3"
                  style={{ top: `${96 + idx * 18}px` }}
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF1F2] text-[#D62839]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-[var(--font-display)] text-2xl font-extrabold text-[#D62839]/25">
                      {step}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <Heading as="h3" size="h4">
                      {title}
                    </Heading>
                    <Text variant="muted">{description}</Text>
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Donor Cards (3D Card Gallery) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <Eyebrow>Featured Donors</Eyebrow>
            <Heading as="h2">Available Donors in the Directory</Heading>
            <Text variant="muted">
              Sample profiles of registered volunteers currently marked as available.
            </Text>
          </div>
          <Link to="/donors">
            <Button variant="outline" rightIcon={Search}>
              View All Donors
            </Button>
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 perspective-1000">
          {featuredDonors.map((donor, idx) => (
            <ScrollReveal key={donor.id} delay={idx * 90} className="h-full">
              <div className="card-3d h-full rounded-2xl">
                <DonorCard
                  donor={donor}
                  onContact={(d) => setSelectedDonor(d)}
                />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 5. Why Choose LifeDrop */}
      <section className="border-y border-[#E5E7EB]/70 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl space-y-2">
            <Eyebrow>Why Choose LifeDrop</Eyebrow>
            <Heading as="h2">Built for clarity, trust, and accessibility</Heading>
            <Text variant="muted">
              Every detail of the directory is focused on helping communities connect
              quickly and respectfully.
            </Text>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE.map(({ title, description, icon: Icon }) => (
              <Card key={title} variant="flat" className="space-y-3 transition-colors hover:bg-[#FFF1F2]/40">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#D62839] shadow-xs">
                  <Icon className="h-5 w-5" />
                </span>
                <Heading as="h3" size="h4">
                  {title}
                </Heading>
                <Text variant="muted">{description}</Text>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ Section */}
      <FaqSection />

      {/* 7. Bottom CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Card variant="tinted" className="flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl space-y-2">
            <Heading as="h2" size="h3">
              Ready to join our community of donors?
            </Heading>
            <Text variant="muted">
              Register your blood group and city in under a minute so people nearby can
              find you when needed.
            </Text>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/become-donor">
              <Button size="lg" leftIcon={UserPlus}>
                Become a Donor
              </Button>
            </Link>
            <Link to="/donors">
              <Button size="lg" variant="outline">
                Find Blood Donors
              </Button>
            </Link>
          </div>
        </Card>
      </section>

      {/* Lightweight Contact Modal */}
      {selectedDonor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#202431]/40 p-4 backdrop-blur-xs animate-[var(--animate-fade-in)]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="donor-contact-title"
        >
          <Card className="w-full max-w-md space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF1F2] font-[var(--font-display)] text-base font-extrabold text-[#D62839]">
                  {selectedDonor.blood_group}
                </span>
                <div>
                  <Heading as="h3" size="h4" id="donor-contact-title">
                    {selectedDonor.full_name}
                  </Heading>
                  <Text variant="caption">{selectedDonor.city}</Text>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDonor(null)}
                className="rounded-lg p-1.5 text-[#777777] hover:bg-[#F3F4F6] hover:text-[#202431] cursor-pointer"
                aria-label="Close contact dialog"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-xl bg-[#F8F9FB] p-4 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#777777]">Phone Number</span>
                <span className="font-semibold text-[#202431]">{selectedDonor.phone}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#777777]">Availability</span>
                <Badge variant="success" dot>
                  Available
                </Badge>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setSelectedDonor(null)}>
                Close
              </Button>
              <a href={`tel:${selectedDonor.phone}`}>
                <Button leftIcon={Phone}>Call Donor</Button>
              </a>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
