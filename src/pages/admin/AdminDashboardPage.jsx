import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  MapPin,
  UserCheck,
  UserPlus,
  Users,
  UserX,
} from 'lucide-react';
import { AnimatedCounter } from '../../components/animations';
import { Badge, Button, Card, Heading, Text } from '../../components/common';
import { useAppContext } from '../../context/AppContext';
import { BLOOD_GROUPS } from '../../data/mockDonors';

const AVAILABILITY_COLORS = ['#DC2626', '#E5E7EB'];

export function AdminDashboardPage() {
  const { donors, requests, setRequestStatus, activityLogs, userProfiles, stats } =
    useAppContext();

  const unavailableDonors = Math.max(0, stats.totalDonors - stats.availableDonors);

  const kpiCards = [
    {
      label: 'Total Registered Donors',
      value: stats.totalDonors,
      icon: Users,
      badge: 'Live directory count',
      positive: true,
    },
    {
      label: 'Available Donors',
      value: stats.availableDonors,
      icon: UserCheck,
      badge: `${Math.round((stats.availableDonors / Math.max(1, stats.totalDonors)) * 100)}% of total`,
      positive: true,
    },
    {
      label: 'Total Users',
      value: userProfiles.length,
      icon: UserX,
      badge: `${unavailableDonors} donors resting`,
      positive: true,
    },
    {
      label: 'Cities Covered',
      value: stats.citiesCovered,
      icon: MapPin,
      badge: '8 blood groups tracked',
      positive: true,
    },
  ];

  // Chart 1: Blood Group Distribution (from actual donors state)
  const bloodGroupData = useMemo(
    () =>
      BLOOD_GROUPS.map((group) => ({
        group,
        count: donors.filter((d) => d.blood_group === group).length,
      })),
    [donors]
  );

  // Chart 2: Donor Availability (from actual donors state)
  const availabilityData = useMemo(
    () => [
      { name: 'Available', value: stats.availableDonors },
      { name: 'Unavailable', value: unavailableDonors },
    ],
    [stats.availableDonors, unavailableDonors]
  );

  // Chart 3: Monthly Registration Trends (computed from actual donor records)
  const monthlyTrendData = useMemo(() => {
    const months = [];
    const now = new Date();
    for (let i = 5; i >= 0; i -= 1) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const label = d.toLocaleString('en-US', { month: 'short' });
      const count = donors.filter((donor) =>
        (donor.created_at || '').startsWith(key)
      ).length;
      months.push({ month: label, donors: count });
    }
    return months;
  }, [donors]);

  const recentRegistrations = useMemo(() => donors.slice(0, 5), [donors]);
  const recentActivities = useMemo(() => activityLogs.slice(0, 4), [activityLogs]);
  const latestDonors = useMemo(() => donors.slice(0, 4), [donors]);

  const resolveAdminName = (adminId) => {
    const found = userProfiles.find((u) => u.id === adminId);
    return found ? found.full_name : 'Admin';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <Text variant="muted">
            Monitor donor growth, blood group balance, and city coverage in real time.
          </Text>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link to="/admin/add-donor">
            <Button size="sm" leftIcon={UserPlus}>
              Add New Donor
            </Button>
          </Link>
          <Link to="/admin/donors">
            <Button size="sm" variant="outline" rightIcon={ArrowRight}>
              Manage Donors
            </Button>
          </Link>
        </div>
      </div>

      {/* Four Statistic Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map(({ label, value, icon: Icon, badge, positive }) => (
          <Card key={label} variant="interactive" padding="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
                  {label}
                </p>
                <p className="mt-2 font-[var(--font-display)] text-3xl font-extrabold text-[#111827]">
                  <AnimatedCounter value={value} />
                </p>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FEF2F2] text-[#DC2626]">
                <Icon className="h-5 w-5" />
              </span>
            </div>
            <p
              className={`mt-3 text-xs font-medium ${
                positive ? 'text-emerald-700' : 'text-[#6B7280]'
              }`}
            >
              {badge}
            </p>
          </Card>
        ))}
      </div>

      {/* Recharts Section */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <Heading as="h2" size="h4">
                Blood Group Distribution
              </Heading>
              <Text variant="caption">Registered donors per blood type</Text>
            </div>
            <Badge variant="primary">8 Groups</Badge>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={bloodGroupData}
                margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis
                  dataKey="group"
                  tick={{ fill: '#6B7280', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: '#6B7280', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: '#FEF2F2' }}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #E5E7EB',
                    boxShadow: '0 4px 16px rgba(32,36,49,0.08)',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" name="Donors" fill="#DC2626" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="lg:col-span-3">
          <div className="mb-4">
            <Heading as="h2" size="h4">
              Donor Availability
            </Heading>
            <Text variant="caption">Available vs. unavailable</Text>
          </div>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={availabilityData}
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={76}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {availabilityData.map((entry, idx) => (
                    <Cell
                      key={entry.name}
                      fill={AVAILABILITY_COLORS[idx % AVAILABILITY_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #E5E7EB',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-center gap-5 text-xs font-medium">
            <span className="flex items-center gap-1.5 text-[#111827]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#DC2626]" />
              Available ({stats.availableDonors})
            </span>
            <span className="flex items-center gap-1.5 text-[#6B7280]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#E5E7EB]" />
              Unavailable ({unavailableDonors})
            </span>
          </div>
        </Card>

        <Card className="lg:col-span-4">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <Heading as="h2" size="h4">
                Monthly Registration Trends
              </Heading>
              <Text variant="caption">Last 6 months growth</Text>
            </div>
            <Badge variant="success">Live</Badge>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={monthlyTrendData}
                margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="lifedropRed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#DC2626" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#DC2626" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis
                  dataKey="month"
                  tick={{ fill: '#6B7280', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#6B7280', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #E5E7EB',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="donors"
                  name="Registrations"
                  stroke="#DC2626"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#lifedropRed)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Recent Registrations, Recent Activities, Latest Donors */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <Heading as="h2" size="h4">
              Recent Registrations
            </Heading>
            <Link
              to="/admin/donors"
              className="text-xs font-semibold text-[#DC2626] hover:underline"
            >
              View all
            </Link>
          </div>

          <div className="divide-y divide-[#E5E7EB]">
            {recentRegistrations.map((donor) => (
              <div key={donor.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#111827]">
                    {donor.full_name}
                  </p>
                  <p className="truncate text-xs text-[#6B7280]">
                    {donor.city} &bull; {donor.created_at?.split('T')[0]}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant="primary">{donor.blood_group}</Badge>
                  <Badge variant={donor.availability ? 'success' : 'neutral'} dot>
                    {donor.availability ? 'Available' : 'Resting'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="lg:col-span-4">
          <div className="mb-4 flex items-center justify-between">
            <Heading as="h2" size="h4">
              Recent Activities
            </Heading>
            <Link
              to="/admin/activity-logs"
              className="text-xs font-semibold text-[#DC2626] hover:underline"
            >
              Logs
            </Link>
          </div>

          <div className="space-y-4">
            {recentActivities.map((item) => (
              <div key={item.id} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#DC2626]">
                  <Activity className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#111827]">
                    {item.description}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#6B7280]">
                    {resolveAdminName(item.admin_id)} &bull;{' '}
                    {new Date(item.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="lg:col-span-3">
          <div className="mb-4 flex items-center justify-between">
            <Heading as="h2" size="h4">
              Urgent Requests
            </Heading>
            <Badge variant="solid">{stats.openRequests} Open</Badge>
          </div>

          <div className="space-y-3">
            {requests.slice(0, 4).map((req) => (
              <div
                key={req.id}
                className="space-y-2 rounded-xl bg-[#F9FAFB] p-3 border border-[#E5E7EB]/60"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-semibold text-[#111827]">
                    {req.patient_name}
                  </span>
                  <Badge variant="primary">{req.blood_group}</Badge>
                </div>
                <p className="truncate text-xs text-[#6B7280]">
                  {req.hospital}, {req.city}
                </p>
                <div className="flex items-center justify-between">
                  <Badge variant={req.status === 'Open' ? 'warning' : 'success'} dot>
                    {req.status}
                  </Badge>
                  <button
                    type="button"
                    onClick={() =>
                      setRequestStatus(
                        req.id,
                        req.status === 'Open' ? 'Fulfilled' : 'Open'
                      )
                    }
                    className="text-xs font-semibold text-[#DC2626] hover:underline cursor-pointer"
                  >
                    {req.status === 'Open' ? 'Mark Fulfilled' : 'Reopen'}
                  </button>
                </div>
              </div>
            ))}
            {requests.length === 0 && (
              <Text variant="caption">No urgent blood requests yet.</Text>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
