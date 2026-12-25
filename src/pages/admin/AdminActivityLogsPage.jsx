import React, { useMemo, useState } from 'react';
import { Activity, Calendar, Clock, Search, User } from 'lucide-react';
import { Badge, Card, Heading, Input, Select, Text } from '../../components/common';
import { useAppContext } from '../../context/AppContext';

const ACTIVITY_LABELS = {
  donor_created: { label: 'Donor Created', variant: 'success' },
  donor_updated: { label: 'Donor Updated', variant: 'primary' },
  donor_deleted: { label: 'Donor Deleted', variant: 'solid' },
  availability_changed: { label: 'Availability Changed', variant: 'warning' },
  admin_login: { label: 'Admin Login', variant: 'neutral' },
  account_change: { label: 'Account Change', variant: 'primary' },
};

export function AdminActivityLogsPage() {
  const { activityLogs, userProfiles } = useAppContext();

  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  const resolveAdminName = (adminId) => {
    const found = userProfiles.find((u) => u.id === adminId);
    return found ? found.full_name : 'System Admin';
  };

  const filteredLogs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return activityLogs.filter((log) => {
      const adminName = resolveAdminName(log.admin_id).toLowerCase();
      const matchesQuery =
        !q || log.description.toLowerCase().includes(q) || adminName.includes(q);
      const matchesType = typeFilter === 'all' || log.action === typeFilter;
      return matchesQuery && matchesType;
    });
  }, [activityLogs, userProfiles, query, typeFilter]);

  return (
    <div className="space-y-6">
      <div>
        <Text variant="muted">
          Audit trail of donor updates, availability changes, admin logins, and account
          changes.
        </Text>
      </div>

      <Card>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Input
              label="Search Activity Logs"
              placeholder="Search by description or admin name..."
              leftIcon={Search}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="lg:col-span-4">
            <Select
              label="Activity Type"
              placeholder=""
              options={[
                { value: 'all', label: 'All Activities' },
                { value: 'donor_created', label: 'Donor Created' },
                { value: 'donor_updated', label: 'Donor Updated' },
                { value: 'donor_deleted', label: 'Donor Deleted' },
                { value: 'availability_changed', label: 'Availability Changed' },
                { value: 'admin_login', label: 'Admin Login' },
                { value: 'account_change', label: 'Account Changes' },
              ]}
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            />
          </div>
          <div className="lg:col-span-2 lg:text-right">
            <Text variant="caption" className="font-medium text-[#202431]">
              {filteredLogs.length} {filteredLogs.length === 1 ? 'entry' : 'entries'}
            </Text>
          </div>
        </div>
      </Card>

      <Card padding="p-0" className="overflow-hidden">
        {filteredLogs.length === 0 ? (
          <div className="py-12 text-center">
            <Activity className="mx-auto mb-2 h-8 w-8 text-[#777777]" />
            <Heading as="h3" size="h4">
              No activity logs found
            </Heading>
            <Text variant="muted" className="mt-1">
              Try adjusting your search or activity type filter.
            </Text>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="border-b border-[#E5E7EB] bg-[#F8F9FB] text-xs uppercase text-[#777777]">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Activity</th>
                  <th className="px-5 py-3.5 font-semibold">Description</th>
                  <th className="px-5 py-3.5 font-semibold">Admin Name</th>
                  <th className="px-5 py-3.5 font-semibold">Date</th>
                  <th className="px-5 py-3.5 font-semibold">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] bg-white">
                {filteredLogs.map((log) => {
                  const meta = ACTIVITY_LABELS[log.action] || {
                    label: log.action,
                    variant: 'neutral',
                  };
                  const dt = new Date(log.created_at);
                  const formattedDate = dt.toISOString().split('T')[0];
                  const formattedTime = dt.toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  });

                  return (
                    <tr key={log.id} className="hover:bg-[#F8F9FB]/70">
                      <td className="px-5 py-4">
                        <Badge variant={meta.variant}>{meta.label}</Badge>
                      </td>
                      <td className="px-5 py-4 font-medium text-[#202431]">
                        {log.description}
                      </td>
                      <td className="px-5 py-4 text-[#202431]">
                        <span className="inline-flex items-center gap-1.5">
                          <User className="h-3.5 w-3.5 text-[#777777]" />
                          {resolveAdminName(log.admin_id)}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-xs text-[#777777]">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" />
                          {formattedDate}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-xs text-[#777777]">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5" />
                          {formattedTime}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
