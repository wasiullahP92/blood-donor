import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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
  UserCheck,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  Eyebrow,
  Heading,
  Select,
  Text,
} from '../../components/common';
import {
  AnimatedCounter,
  InfiniteMarquee,
  ScrollReveal,
  SplitText,
} from '../../components/animations';
import { DonorCard } from '../../components/donor/DonorCard';
import { BloodDonationIllustration } from '../../components/home/BloodDonationIllustration';
import { FaqSection } from '../../components/home/FaqSection';
import { useAppContext } from '../../context/AppContext';
import { BLOOD_GROUPS } from '../../data/mockDonors';

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Search by Group & City',
    description:
      'Filter the directory by blood group, city, and live availability in seconds.',
    icon: Search,
  },
  {
    step: '02',
    title: 'Review Verified Profiles',
    description:
      'Check availability status, donation history, and consent-protected contact info.',
    icon: Clock,
  },
  {
    step: '03',
    title: 'Connect Directly',
    description:
      'Reach out directly to available donors who have opted in to share contact details.',
    icon: Phone,
  },
];

const WHY_CHOOSE = [
  {
    title: 'Modern & Accessible',
    description:
      'Built for clarity so families and coordinators find compatible donors effortlessly.',
    icon: Sparkles,
  },
  {
    title: 'Verified Profiles',
    description:
      'Directory administrators review profiles to keep community records accurate.',
    icon: ShieldCheck,
  },
  {
    title: 'Consent-First Privacy',
    description:
      'Donors control their own public contact visibility and can withdraw consent anytime.',
    icon: CheckCircle2,
  },
  {
    title: 'Free Community Network',
    description:
      'Always free to search and free to join as a voluntary blood donor.',
    icon: HeartHandshake,
  },
];

export function HomePage() {
  const { donors, stats } = useAppContext();
  const navigate = useNavigate();

  const [selectedDonor, setSelectedDonor] = useState(null);
  const [searchGroup, setSearchGroup] = useState('');
  const [searchCity, setSearchCity] = useState('');
  const [searchAvailability, setSearchAvailability] = useState('available');

  const cityOptions = useMemo(
    () => Array.from(new Set(donors.map((d) => d.city))).sort(),
    [donors]
  );

  const featuredDonors = useMemo(
    () => donors.filter((d) => d.availability).slice(0, 3),
    [donors]
  );

  const statItems = [
    {
      label: 'Registered Donors',
      value: stats.totalDonors,
      icon: Users,
      note: 'Verified community members',
    },
    {
      label: 'Available Donors',
      value: stats.availableDonors,
      icon: UserCheck,
      note: 'Ready to donate now',
    },
    {
      label: 'Blood Groups',
      value: BLOOD_GROUPS.length,
      icon: Droplet,
      note: 'All 8 ABO / Rh types',
    },
    {
      label: 'Cities Covered',
      value: stats.citiesCovered,
      icon: MapPin,
      note: 'Active local networks',
    },
  ];

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchGroup) params.set('group', searchGroup);
    if (searchCity) params.set('city', searchCity);
    if (searchAvailability && searchAvailability !== 'all') {
      params.set('availability', searchAvailability);
    }
    const qs = params.toString();
    navigate(qs ? `/donors?${qs}` : '/donors');
  };

  return (
    <div className="space-y-20 pb-20">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E5E7EB]/80 bg-gradient-to-b from-white via-[#FEF2F2]/35 to-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6 animate-[var(--animate-slide-up)]">
              <Eyebrow icon={Droplet}>Healthcare Donor Network</Eyebrow>

              <Heading as="h1" size="h1">
                <SplitText
                  text="Every Drop Counts. Every Donor Matters."
                  highlightWord="Matters"
                />
              </Heading>

              <Text variant="lead" className="max-w-xl">
                Connect with registered, verified blood donors in your city through a
                modern, privacy-first availability directory.
              </Text>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link to="/donors">
                  <Button size="lg" rightIcon={ArrowRight}>
                    Find Donors
                  </Button>
                </Link>
                <Link to="/become-donor">
                  <Button size="lg" variant="outline" leftIcon={UserPlus}>
                    Become a Donor
                  </Button>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2 text-xs sm:text-sm text-[#6B7280]">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#DC2626]" />
                  Verified Volunteers
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#DC2626]" />
                  Consent-Protected Contact
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ScrollReveal variant="image" delay={120}>
                <BloodDonationIllustration />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Infinite Marquee */}
      <div className="-mt-20">
        <InfiniteMarquee donors={donors} />
      </div>

      {/* Quick Action Hub Cards */}
      <section className="mx-auto -mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <Link to="/donors" className="group block">
            <Card variant="interactive" className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#DC2626] to-[#B91C1C] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
                  <Search className="h-6 w-6" />
                </span>
                <div>
                  <Heading as="h2" size="h4">
                    Find Blood Donor
                  </Heading>
                  <Text variant="muted" className="mt-0.5">
                    Search by blood group, city &amp; live availability
                  </Text>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-[#DC2626] transition-transform duration-200 group-hover:translate-x-1" />
            </Card>
          </Link>

          <Link to="/become-donor" className="group block">
            <Card variant="interactive" className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#DC2626] to-[#B91C1C] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
                  <Droplet className="h-6 w-6" />
                </span>
                <div>
                  <Heading as="h2" size="h4">
                    Become a Donor
                  </Heading>
                  <Text variant="muted" className="mt-0.5">
                    Publish your donor profile &amp; manage consent
                  </Text>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-[#DC2626] transition-transform duration-200 group-hover:translate-x-1" />
            </Card>
          </Link>
        </div>
      </section>

      {/* 2. Quick Donor Search Bar */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Card className="border-[#E5E7EB] bg-white shadow-[var(--shadow-card-hover)]">
          <form
            onSubmit={handleQuickSearch}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end"
          >
            <div className="lg:col-span-3">
              <Select
                label="Blood Group"
                placeholder="All Blood Groups"
                options={BLOOD_GROUPS}
                value={searchGroup}
                onChange={(e) => setSearchGroup(e.target.value)}
              />
            </div>

            <div className="lg:col-span-4">
              <Select
                label="City"
                placeholder="All Cities"
                options={cityOptions}
                leftIcon={MapPin}
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
              />
            </div>

            <div className="lg:col-span-3">
              <Select
                label="Availability"
                placeholder=""
                leftIcon={UserCheck}
                options={[
                  { value: 'available', label: 'Available Only' },
                  { value: 'all', label: 'All Statuses' },
                  { value: 'unavailable', label: 'Unavailable Only' },
                ]}
                value={searchAvailability}
                onChange={(e) => setSearchAvailability(e.target.value)}
              />
            </div>

            <div className="lg:col-span-2">
              <Button type="submit" size="md" fullWidth leftIcon={Search}>
                Search
              </Button>
            </div>
          </form>
        </Card>
      </section>

      {/* 3. Four Statistics Cards */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {statItems.map(({ label, value, icon: Icon, note }, idx) => (
            <ScrollReveal key={label} delay={idx * 80}>
              <Card
                variant="interactive"
                className="flex items-center justify-between gap-4"
              >
                <div>
                  <Text variant="caption" className="font-semibold uppercase tracking-wide">
                    {label}
                  </Text>
                  <p className="mt-1 font-[var(--font-display)] text-3xl font-extrabold text-[#111827]">
                    <AnimatedCounter value={value} />
                  </p>
                  <Text variant="caption" className="mt-0.5">
                    {note}
                  </Text>
                </div>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FEF2F2] text-[#DC2626]">
                  <Icon className="h-6 w-6" />
                </span>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 4. Featured Donor Profile Cards */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <Eyebrow>Featured Donors</Eyebrow>
            <Heading as="h2">Available Donors in the Directory</Heading>
            <Text variant="muted">
              Verified volunteers currently available to donate in their local cities.
            </Text>
          </div>
          <Link to="/donors">
            <Button variant="outline" rightIcon={ArrowRight}>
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
                  onViewProfile={() => navigate('/donors')}
                  onViewContact={(d) => setSelectedDonor(d)}
                />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 5. All Eight Blood Groups Section */}
      <section className="border-y border-[#E5E7EB]/80 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <Eyebrow icon={Droplet}>Blood Groups</Eyebrow>
              <Heading as="h2">Browse by Blood Group</Heading>
              <Text variant="muted">
                Select any of the eight blood groups to view registered and available
                donors.
              </Text>
            </div>
            <Link to="/donors">
              <Button variant="ghost" rightIcon={ArrowRight}>
                Explore Directory
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {BLOOD_GROUPS.map((group, idx) => {
              const groupDonors = donors.filter((d) => d.blood_group === group);
              const availableCount = groupDonors.filter((d) => d.availability).length;

              return (
                <ScrollReveal key={group} delay={idx * 40}>
                  <Link
                    to={`/donors?group=${encodeURIComponent(group)}`}
                    className="group block h-full"
                  >
                    <Card
                      variant="interactive"
                      padding="p-4"
                      className="flex h-full flex-col items-center justify-between text-center"
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FEF2F2] font-[var(--font-display)] text-lg font-extrabold text-[#DC2626] transition-colors group-hover:bg-[#DC2626] group-hover:text-white">
                        {group}
                      </span>
                      <div className="mt-3">
                        <p className="text-sm font-bold text-[#111827]">
                          {groupDonors.length} {groupDonors.length === 1 ? 'Donor' : 'Donors'}
                        </p>
                        <p className="text-xs text-[#6B7280]">
                          {availableCount} available
                        </p>
                      </div>
                    </Card>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. How It Works (Three Steps) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-3 lg:sticky lg:top-24 lg:col-span-5">
            <Eyebrow>How It Works</Eyebrow>
            <Heading as="h2">Find a donor in three simple steps</Heading>
            <Text variant="muted">
              Designed with a clean healthcare workflow so you can search, verify
              availability, and connect without friction.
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
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#DC2626]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-[var(--font-display)] text-2xl font-extrabold text-[#DC2626]/25">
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

      {/* 7. Why Choose LifeDrop */}
      <section className="border-y border-[#E5E7EB]/80 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl space-y-2">
            <Eyebrow>Why LifeDrop</Eyebrow>
            <Heading as="h2">Built for clarity, trust, and privacy</Heading>
            <Text variant="muted">
              Every detail is crafted to help communities connect respectfully and
              efficiently.
            </Text>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE.map(({ title, description, icon: Icon }) => (
              <Card
                key={title}
                variant="flat"
                className="space-y-3 transition-colors hover:bg-[#FEF2F2]/50"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#DC2626] shadow-xs">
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

      {/* 8. FAQ Section */}
      <FaqSection />

      {/* 9. Professional CTA Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Card className="relative overflow-hidden border-none bg-gradient-to-r from-[#111827] via-[#1F2937] to-[#111827] p-8 text-white shadow-xl sm:p-12">
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DC2626]/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#FCA5A5]">
                <Droplet className="h-3.5 w-3.5 fill-current" />
                Join the Network
              </span>
              <h2 className="font-[var(--font-display)] text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Ready to make an impact in your city?
              </h2>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                Register your blood group and availability in under a minute, or search
                our directory to connect with verified donors nearby.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link to="/become-donor">
                <Button size="lg" leftIcon={UserPlus}>
                  Become a Donor
                </Button>
              </Link>
              <Link to="/donors">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-gray-600 bg-transparent text-white hover:border-white hover:bg-white/10"
                >
                  Find Donors
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </section>

      {/* Contact Modal */}
      {selectedDonor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/45 p-4 backdrop-blur-xs animate-[var(--animate-fade-in)]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="donor-contact-title"
        >
          <Card className="w-full max-w-md space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FEF2F2] font-[var(--font-display)] text-sm font-extrabold text-[#DC2626]">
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
                className="rounded-lg p-1.5 text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] cursor-pointer"
                aria-label="Close contact dialog"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-xl bg-[#F9FAFB] p-4 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#6B7280]">Phone Number</span>
                <span className="font-semibold text-[#111827]">{selectedDonor.phone}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#6B7280]">Availability</span>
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
