import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';
import {
  AlertTriangle,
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
} from 'lucide-react';
import {
  AnimatedCounter,
  InfiniteMarquee,
  ScrollReveal,
  SplitText,
} from '../../components/animations';
import {
  Button,
  Card,
  Eyebrow,
  Heading,
  Select,
  Text,
} from '../../components/common';
import { BloodCompatibilityHelper } from '../../components/common/BloodCompatibilityHelper';
import { DonorCard } from '../../components/donor/DonorCard';
import { BloodDonationIllustration } from '../../components/home/BloodDonationIllustration';
import { FaqSection } from '../../components/home/FaqSection';
import { useAppContext } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import { BLOOD_GROUPS } from '../../data/mockDonors';
import { evaluateSmartAvailability, PAKISTANI_CITIES } from '../../utils/donorUtils';

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Search Group & City',
    description:
      'Filter verified donors in Peshawar, Mardan, Islamabad, Lahore, Karachi, and nearby cities.',
    icon: Search,
  },
  {
    step: '02',
    title: 'Check Smart Availability',
    description:
      'See who is available today—donors who donated within 3 months automatically show their next eligible date.',
    icon: Clock,
  },
  {
    step: '03',
    title: 'Call or WhatsApp Directly',
    description:
      'Connect in one tap with consent-protected Call & WhatsApp buttons, or post an Urgent Blood Request.',
    icon: Phone,
  },
];

const WHY_CHOOSE = [
  {
    title: 'Verified Donors',
    description:
      'Admin-verified profiles and authentic community records you can trust.',
    icon: ShieldCheck,
  },
  {
    title: 'Free Forever',
    description:
      '100% free to search, post urgent requests, and register as a voluntary donor.',
    icon: HeartHandshake,
  },
  {
    title: 'Privacy Protected',
    description:
      'Phone numbers are masked publicly and shared only with donor consent or sign-in.',
    icon: CheckCircle2,
  },
  {
    title: '30-Second Emergency Flow',
    description:
      'Instant compatible-donor matching and WhatsApp group sharing when time matters.',
    icon: Sparkles,
  },
];

export function HomePage() {
  const { donors, donorsLoading, stats, hasDemoData } = useAppContext();
  const { lang, t } = useLanguage();
  const navigate = useNavigate();
  const outletCtx = useOutletContext() || {};

  const [searchGroup, setSearchGroup] = useState('');
  const [searchCity, setSearchCity] = useState('');
  const [searchAvailability, setSearchAvailability] = useState('all');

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

  const featuredDonors = useMemo(
    () => donors.filter((d) => evaluateSmartAvailability(d).canDonate).slice(0, 3),
    [donors]
  );

  const howItWorks = [
    {
      step: '01',
      title: t('step1Title'),
      description: t('step1Desc'),
      icon: Search,
    },
    {
      step: '02',
      title: t('step2Title'),
      description: t('step2Desc'),
      icon: Clock,
    },
    {
      step: '03',
      title: t('step3Title'),
      description: t('step3Desc'),
      icon: Phone,
    },
  ];

  const whyChoose = [
    { title: t('why1Title'), description: t('why1Desc'), icon: ShieldCheck },
    { title: t('why2Title'), description: t('why2Desc'), icon: HeartHandshake },
    { title: t('why3Title'), description: t('why3Desc'), icon: CheckCircle2 },
    { title: t('why4Title'), description: t('why4Desc'), icon: Sparkles },
  ];

  const statItems = [
    {
      label: t('registeredDonors'),
      value: stats.totalDonors,
      icon: Users,
      note: t('realDbRecords'),
    },
    {
      label: t('availableDonors'),
      value: stats.availableDonors,
      icon: UserCheck,
      note: t('eligibleToday'),
    },
    {
      label: t('bloodGroupsLabel'),
      value: BLOOD_GROUPS.length,
      icon: Droplet,
      note: t('activeGroupsNote'),
    },
    {
      label: t('citiesCovered'),
      value: stats.citiesCovered,
      icon: MapPin,
      note: t('citiesWithDonors'),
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
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6 animate-[var(--animate-slide-up)]">
              <Eyebrow icon={Droplet}>{t('heroEyebrow')}</Eyebrow>

              <Heading
                as="h1"
                size="h1"
                className={lang === 'ur' ? 'leading-[1.45] sm:leading-[1.4]' : ''}
              >
                <SplitText text={t('heroHeadline')} highlightWord="Matters" />
              </Heading>

              <Text variant="lead" className="max-w-xl">
                {t('heroSubtitle')}
              </Text>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link to="/donors">
                  <Button size="lg" rightIcon={ArrowRight}>
                    {t('findDonorsBtn')}
                  </Button>
                </Link>
                <Link to="/become-donor">
                  <Button size="lg" variant="outline" leftIcon={UserPlus}>
                    {t('becomeDonorBtn')}
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="secondary"
                  leftIcon={AlertTriangle}
                  onClick={() => outletCtx.openEmergency?.()}
                >
                  {t('urgentBtn')}
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2 text-xs sm:text-sm text-[#6B7280]">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#DC2626]" />
                  {t('verifiedDonorsTag')}
                </span>
                <span className="flex items-center gap-1.5">
                  <HeartHandshake className="h-4 w-4 text-[#DC2626]" />
                  {t('freeForeverTag')}
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#DC2626]" />
                  {t('privacyProtectedTag')}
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

      {/* Live "Available Now" Marquee Strip */}
      <div className="-mt-20">
        <InfiniteMarquee donors={donors} />
      </div>

      {/* Quick Action Hub Cards */}
      <section className="mx-auto -mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Link to="/donors" className="group block">
            <Card variant="interactive" className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#DC2626] to-[#B91C1C] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
                  <Search className="h-6 w-6" />
                </span>
                <div>
                  <Heading as="h2" size="h4">
                    {t('quickFindTitle')}
                  </Heading>
                  <Text variant="muted" className="mt-0.5">
                    {t('quickFindDesc')}
                  </Text>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-[#DC2626] transition-transform duration-200 group-hover:translate-x-1" />
            </Card>
          </Link>

          <Link to="/become-donor" className="group block">
            <Card variant="interactive" className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#DC2626] to-[#B91C1C] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
                  <Droplet className="h-6 w-6" />
                </span>
                <div>
                  <Heading as="h2" size="h4">
                    {t('quickDonateTitle')}
                  </Heading>
                  <Text variant="muted" className="mt-0.5">
                    {t('quickDonateDesc')}
                  </Text>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-[#DC2626] transition-transform duration-200 group-hover:translate-x-1" />
            </Card>
          </Link>

          <Link to="/requests" className="group block sm:col-span-2 lg:col-span-1">
            <Card variant="interactive" className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-[#111827] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
                  <AlertTriangle className="h-6 w-6 text-[#FCA5A5]" />
                </span>
                <div>
                  <Heading as="h2" size="h4">
                    {t('quickRequestsTitle')}
                  </Heading>
                  <Text variant="muted" className="mt-0.5">
                    {stats.openRequests} {t('quickRequestsOpen')}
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
                label={t('bloodGroupLabel')}
                placeholder={t('allBloodGroups')}
                options={BLOOD_GROUPS}
                value={searchGroup}
                onChange={(e) => setSearchGroup(e.target.value)}
              />
            </div>

            <div className="lg:col-span-4">
              <Select
                label={t('cityLabel')}
                placeholder={t('allCities')}
                options={cityOptions}
                leftIcon={MapPin}
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
              />
            </div>

            <div className="lg:col-span-3">
              <Select
                label={t('availabilityLabel')}
                placeholder=""
                leftIcon={UserCheck}
                options={[
                  { value: 'all', label: t('allStatuses') },
                  { value: 'available', label: t('availableNow') },
                  { value: 'unavailable', label: t('unavailable') },
                ]}
                value={searchAvailability}
                onChange={(e) => setSearchAvailability(e.target.value)}
              />
            </div>

            <div className="lg:col-span-2">
              <Button type="submit" size="md" fullWidth leftIcon={Search}>
                {t('searchBtn')}
              </Button>
            </div>
          </form>
        </Card>
      </section>

      {/* 3. Four Real-Data Statistics Cards */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {statItems.map(({ label, value, icon: Icon, note }, idx) => (
            <ScrollReveal key={label} delay={idx * 80}>
              <Card
                variant="interactive"
                className="flex items-center justify-between gap-4"
              >
                <div>
                  <Text
                    as="h3"
                    variant="caption"
                    className="font-semibold uppercase tracking-wide"
                  >
                    {label}
                  </Text>
                  {donorsLoading ? (
                    <div className="mt-2 h-8 w-14 animate-pulse rounded-lg bg-[#E5E7EB]" />
                  ) : (
                    <p className="mt-1 font-[var(--font-display)] text-3xl font-extrabold text-[#111827]">
                      <AnimatedCounter value={value} />
                    </p>
                  )}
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
        {hasDemoData && (
          <p className="mt-3 text-center text-xs text-[#6B7280]">
            {t('includesDemoNote')}
          </p>
        )}
      </section>

      {/* 4. Featured Donor Profile Cards */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <Eyebrow>{t('featuredEyebrow')}</Eyebrow>
            <Heading as="h2">{t('featuredTitle')}</Heading>
            <Text variant="muted">{t('featuredSubtitle')}</Text>
          </div>
          <Link to="/donors">
            <Button variant="outline" rightIcon={ArrowRight}>
              {t('viewAllDonors')}
            </Button>
          </Link>
        </div>

        {featuredDonors.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 perspective-1000">
            {featuredDonors.map((donor, idx) => (
              <ScrollReveal key={donor.id} delay={idx * 90} className="h-full">
                <div className="card-3d h-full rounded-2xl">
                  <DonorCard
                    donor={donor}
                    onViewProfile={() => navigate('/donors')}
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <Card className="py-10 text-center">
            <Text variant="muted">
              No donors registered yet. Be the first to{' '}
              <Link to="/become-donor" className="font-semibold text-[#DC2626] underline">
                become a donor
              </Link>
              !
            </Text>
          </Card>
        )}
      </section>

      {/* 5. All Eight Blood Groups + Interactive Compatibility Helper */}
      <section className="border-y border-[#E5E7EB]/80 bg-white py-16">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <Eyebrow icon={Droplet}>{t('bloodGroupsLabel')}</Eyebrow>
              <Heading as="h2">{t('browseGroupsTitle')}</Heading>
              <Text variant="muted">{t('browseGroupsSubtitle')}</Text>
            </div>
            <Link to="/donors">
              <Button variant="ghost" rightIcon={ArrowRight}>
                {t('exploreDirectory')}
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {BLOOD_GROUPS.map((group, idx) => {
              const groupDonors = donors.filter((d) => d.blood_group === group);
              const availableCount = groupDonors.filter(
                (d) => evaluateSmartAvailability(d).canDonate
              ).length;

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
                          {groupDonors.length}{' '}
                          {groupDonors.length === 1 ? t('donorSingular') : t('donorPlural')}
                        </p>
                        <p className="text-xs text-[#6B7280]">
                          {availableCount} {t('availableCountLabel')}
                        </p>
                      </div>
                    </Card>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>

          <BloodCompatibilityHelper />
        </div>
      </section>

      {/* 6. How It Works */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-3 lg:sticky lg:top-24 lg:col-span-5">
            <Eyebrow>{t('howItWorks')}</Eyebrow>
            <Heading as="h2">{t('howItWorksTitle')}</Heading>
            <Text variant="muted">{t('howItWorksSubtitle')}</Text>
          </div>

          <div className="space-y-5 lg:col-span-7">
            {howItWorks.map(({ step, title, description, icon: Icon }, idx) => (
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
            <Eyebrow>{t('whyLifeDrop')}</Eyebrow>
            <Heading as="h2">{t('whyTitle')}</Heading>
            <Text variant="muted">{t('whySubtitle')}</Text>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map(({ title, description, icon: Icon }) => (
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

      {/* 9. Professional CTA Section (Fixed High-Contrast Buttons) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Card className="relative overflow-hidden border-none bg-gradient-to-r from-[#DC2626] via-[#B91C1C] to-[#991B1B] p-8 text-white shadow-xl sm:p-12">
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                <Droplet className="h-3.5 w-3.5 fill-current" />
                {t('ctaBadge')}
              </span>
              <h2 className="font-[var(--font-display)] text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {t('ctaTitle')}
              </h2>
              <p className="text-sm sm:text-base text-red-50 leading-relaxed">
                {t('medicalDisclaimer')}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link to="/become-donor">
                <Button size="lg" variant="dark" leftIcon={UserPlus}>
                  {t('becomeDonorBtn')}
                </Button>
              </Link>
              <Link to="/donors">
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-white text-[#111827] hover:bg-red-50"
                  rightIcon={ArrowRight}
                >
                  {t('findDonorsBtn')}
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}
