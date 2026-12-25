import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Mail, MapPin, Phone, User } from 'lucide-react';
import { Button, Card, Heading, Input, Select, Text } from '../../components/common';
import { useAppContext } from '../../context/AppContext';
import { BLOOD_GROUPS } from '../../data/mockDonors';

export function AdminAddDonorPage() {
  const { addDonor } = useAppContext();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: '',
    blood_group: '',
    city: '',
    phone: '',
    email: '',
    availability: true,
    verified: true,
    contact_consent: true,
  });
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    addDonor({
      ...form,
      full_name: form.full_name.trim(),
      city: form.city.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      profile_image: '',
    });
    setSaved(true);
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <Heading as="h2" size="h3">
          Add New Donor
        </Heading>
        <Text variant="muted">
          Create a donor entry directly from the admin console.
        </Text>
      </div>

      {saved ? (
        <Card variant="tinted" className="space-y-4 py-8 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-[#D62839]" />
          <Heading as="h3" size="h4">
            Donor added to directory
          </Heading>
          <div className="flex justify-center gap-3">
            <Button onClick={() => navigate('/admin/donors')}>Manage Donors</Button>
            <Button
              variant="outline"
              onClick={() => {
                setForm({
                  full_name: '',
                  blood_group: '',
                  city: '',
                  phone: '',
                  email: '',
                  availability: true,
                  verified: true,
                  contact_consent: true,
                });
                setSaved(false);
              }}
            >
              Add Another
            </Button>
          </div>
        </Card>
      ) : (
        <Card>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Full Name"
              leftIcon={User}
              placeholder="e.g. Hannah Abbott"
              value={form.full_name}
              onChange={(e) => setForm((p) => ({ ...p, full_name: e.target.value }))}
              required
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Select
                label="Blood Group"
                options={BLOOD_GROUPS}
                value={form.blood_group}
                onChange={(e) => setForm((p) => ({ ...p, blood_group: e.target.value }))}
                required
              />
              <Input
                label="City"
                leftIcon={MapPin}
                placeholder="e.g. Austin, TX"
                value={form.city}
                onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                required
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Phone Number"
                type="tel"
                leftIcon={Phone}
                placeholder="+1 (512) 555-0100"
                value={form.phone}
                onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                required
              />
              <Input
                label="Email Address"
                type="email"
                leftIcon={Mail}
                placeholder="donor@example.com"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                required
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <label className="flex items-center gap-2 rounded-xl bg-[#F8F9FB] p-3 text-xs font-medium text-[#202431] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.availability}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, availability: e.target.checked }))
                  }
                  className="h-4 w-4 accent-[#D62839]"
                />
                Available
              </label>
              <label className="flex items-center gap-2 rounded-xl bg-[#F8F9FB] p-3 text-xs font-medium text-[#202431] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.verified}
                  onChange={(e) => setForm((p) => ({ ...p, verified: e.target.checked }))}
                  className="h-4 w-4 accent-[#D62839]"
                />
                Verified
              </label>
              <label className="flex items-center gap-2 rounded-xl bg-[#F8F9FB] p-3 text-xs font-medium text-[#202431] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.contact_consent}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, contact_consent: e.target.checked }))
                  }
                  className="h-4 w-4 accent-[#D62839]"
                />
                Contact Consent
              </label>
            </div>

            <Button type="submit" size="lg">
              Save Donor
            </Button>
          </form>
        </Card>
      )}
    </div>
  );
}
