import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';

/**
 * Donor service using Supabase `donors` table when configured,
 * with graceful fallback to local state when Supabase env vars are absent.
 * Strips contact details when `contact_consent` is false on public reads.
 */

export async function fetchDonors(fallbackDonors = []) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('donors')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw new Error(error.message);

    return (data || []).map((donor) => ({
      ...donor,
      phone: donor.contact_consent ? donor.phone : null,
      email: donor.contact_consent ? donor.email : null,
    }));
  }

  await new Promise((resolve) => setTimeout(resolve, 150));

  return fallbackDonors.map((donor) => ({
    ...donor,
    phone: donor.contact_consent ? donor.phone : null,
    email: donor.contact_consent ? donor.email : null,
  }));
}

export async function fetchAllDonorsForAdmin(fallbackDonors = []) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('donors')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw new Error(error.message);
    return data || [];
  }

  await new Promise((resolve) => setTimeout(resolve, 150));
  return fallbackDonors;
}

export async function createDonor(payload) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('donors')
      .insert([payload])
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  }

  await new Promise((resolve) => setTimeout(resolve, 200));
  const now = new Date().toISOString();

  return {
    id: `dn-${Date.now().toString().slice(-4)}`,
    verified: false,
    donations_count: 0,
    last_donated: 'First-time donor',
    created_at: now,
    updated_at: now,
    ...payload,
  };
}

export async function updateDonorProfile(donorId, updates) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('donors')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', donorId)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  }

  await new Promise((resolve) => setTimeout(resolve, 180));
  return {
    id: donorId,
    updated_at: new Date().toISOString(),
    ...updates,
  };
}

export async function deleteDonorRecord(donorId) {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('donors').delete().eq('id', donorId);
    if (error) throw new Error(error.message);
    return true;
  }

  await new Promise((resolve) => setTimeout(resolve, 180));
  return true;
}
