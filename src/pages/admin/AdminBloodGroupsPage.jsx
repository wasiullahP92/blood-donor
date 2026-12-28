import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowRight,
  CheckCircle2,
  Droplet,
  Eye,
  MapPin,
  Search,
  Users,
  X,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  Heading,
  Input,
  Select,
  Text,
} from '../../components/common';
import { useAppContext } from '../../context/AppContext';
import { BLOOD_GROUPS } from '../../data/mockDonors';

export function AdminBloodGroupsPage() {
  const { donors } = useAppContext();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [selectedGroup, setSelectedGroup] = useState(null);

  // Compute stats for all 8 blood groups dynamically from donor records
  const groupStats = useMemo(() => {
    return BLOOD_GROUPS.map((group) => {
      const matching = donors.filter((d) => d.blood_group === group);
      const available = matching.filter((d) => d.availability).length;
      const unavailable = matching.length - available;

      return {
        group,
        total: matching.length,
        available,
        unavailable,
        donors: matching,
      };
    });
  }, [donors]);

  // Apply search & filter to blood group cards
  const filteredGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return groupStats.filter((item) => {
      const matchesSearch = !q || item.group.toLowerCase().includes(q);
      const matchesFilter =
        filterType === 'all' ||
        (filterType === 'available' && item.available > 0) ||
        (filterType === 'positive' && item.group.endsWith('+')) ||
        (filterType === 'negative' && item.group.endsWith('-'));

      return matchesSearch && matchesFilter;
    });
  }, [groupStats, searchQuery, filterType]);

  const selectedGroupData = useMemo(
    () => groupStats.find((g) => g.group === selectedGroup) || null,
    [groupStats, selectedGroup]
  );

  return (
    <div className="space-y-6">
      <div>
        <Text variant="muted">
          View registered, available, and unavailable donor counts across all eight blood
          groups.
        </Text>
      </div>

      {/* Search & Filter Controls */}
      <Card>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <Input
              label="Search Blood Group"
              placeholder="e.g. O+, AB-, A..."
              leftIcon={Search}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="lg:col-span-4">
            <Select
              label="Filter Blood Groups"
              placeholder=""
              options={[
                { value: 'all', label: 'All Blood Groups' },
                { value: 'available', label: 'With Available Donors' },
                { value: 'positive', label: 'Rh Positive (+)' },
                { value: 'negative', label: 'Rh Negative (-)' },
              ]}
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            />
          </div>
          <div className="flex items-center justify-end lg:col-span-3">
            {(searchQuery || filterType !== 'all') && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchQuery('');
                  setFilterType('all');
                }}
              >
                Reset Filters
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* Blood Group Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {filteredGroups.map((item) => {
          const isSelected = selectedGroup === item.group;
          return (
            <Card
              key={item.group}
              variant="interactive"
              className={`space-y-4 ${
                isSelected ? 'ring-2 ring-[#DC2626] border-[#DC2626]' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FEF2F2] font-[var(--font-display)] text-lg font-extrabold text-[#DC2626]">
                  {item.group}
                </span>
                <Droplet className="h-5 w-5 text-[#DC2626]" />
              </div>

              <div className="space-y-1.5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[#6B7280]">Total Registered</span>
                  <span className="font-[var(--font-display)] text-base font-extrabold text-[#111827]">
                    {item.total}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#6B7280]">Available</span>
                  <Badge variant={item.available > 0 ? 'success' : 'neutral'} dot>
                    {item.available}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#6B7280]">Unavailable</span>
                  <span className="text-xs font-semibold text-[#6B7280]">
                    {item.unavailable}
                  </span>
                </div>
              </div>

              <Button
                size="sm"
                variant={isSelected ? 'primary' : 'outline'}
                fullWidth
                leftIcon={Eye}
                onClick={() =>
                  setSelectedGroup((prev) => (prev === item.group ? null : item.group))
                }
              >
                {isSelected ? 'Hide Donors' : 'View Donors'}
              </Button>
            </Card>
          );
        })}
      </div>

      {/* Selected Blood Group Donors Panel */}
      {selectedGroupData && (
        <Card className="space-y-4 border-[#DC2626]/30 animate-[var(--animate-slide-up)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] pb-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DC2626] font-[var(--font-display)] text-sm font-extrabold text-white">
                {selectedGroupData.group}
              </span>
              <div>
                <Heading as="h2" size="h4">
                  Donors with Blood Group {selectedGroupData.group}
                </Heading>
                <Text variant="caption">
                  {selectedGroupData.total} registered &bull;{' '}
                  {selectedGroupData.available} available &bull;{' '}
                  {selectedGroupData.unavailable} unavailable
                </Text>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link to="/admin/donors">
                <Button size="sm" variant="outline" rightIcon={ArrowRight}>
                  Manage in Table
                </Button>
              </Link>
              <button
                type="button"
                onClick={() => setSelectedGroup(null)}
                className="rounded-lg p-1.5 text-[#6B7280] hover:bg-[#F3F4F6] cursor-pointer"
                aria-label="Close donor list"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {selectedGroupData.donors.length === 0 ? (
            <div className="py-8 text-center">
              <Users className="mx-auto mb-2 h-7 w-7 text-[#6B7280]" />
              <Text variant="muted">
                No donors currently registered with blood group {selectedGroupData.group}.
              </Text>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {selectedGroupData.donors.map((donor) => (
                <div
                  key={donor.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3.5"
                >
                  <div className="min-w-0">
                    <p className="flex items-center gap-1 truncate text-sm font-semibold text-[#111827]">
                      <span className="truncate">{donor.full_name}</span>
                      {donor.verified && (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#DC2626]" />
                      )}
                    </p>
                    <p className="flex items-center gap-1 truncate text-xs text-[#6B7280]">
                      <MapPin className="h-3 w-3 shrink-0" />
                      {donor.city}
                    </p>
                  </div>
                  <Badge variant={donor.availability ? 'success' : 'neutral'} dot>
                    {donor.availability ? 'Available' : 'Unavailable'}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}

      {/* Donor Distribution Chart */}
      <Card>
        <div className="mb-4">
          <Heading as="h2" size="h4">
            Donor Distribution by Blood Group
          </Heading>
          <Text variant="caption">
            Comparison of available and unavailable registered donors across all groups
          </Text>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={groupStats}
              margin={{ top: 10, right: 12, left: -16, bottom: 0 }}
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
                  fontSize: '12px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar
                dataKey="available"
                name="Available Donors"
                stackId="a"
                fill="#DC2626"
                radius={[0, 0, 0, 0]}
              />
              <Bar
                dataKey="unavailable"
                name="Unavailable Donors"
                stackId="a"
                fill="#E5E7EB"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
