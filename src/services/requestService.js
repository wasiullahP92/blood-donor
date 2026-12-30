import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';
import { BLOOD_COMPATIBILITY } from '../utils/donorUtils';

export const INITIAL_BLOOD_REQUESTS = [
  {
    id: 'req-301',
    patient_name: 'Tariq Mahmood',
    blood_group: 'O-',
    units: 2,
    hospital: 'Lady Reading Hospital',
    city: 'Peshawar',
    urgency: 'Critical',
    deadline: new Date(Date.now() + 6 * 3600 * 1000).toISOString(),
    contact_phone: '+92 300 5550188',
    notes: 'Needed for scheduled surgery at LRH Surgical Ward.',
    status: 'Open',
    created_at: new Date().toISOString(),
  },
  {
    id: 'req-302',
    patient_name: 'Sadia Bibi',
    blood_group: 'A+',
    units: 1,
    hospital: 'Mardan Medical Complex',
    city: 'Mardan',
    urgency: 'Urgent',
    deadline: new Date(Date.now() + 18 * 3600 * 1000).toISOString(),
    contact_phone: '+92 313 5550122',
    notes: 'Please call before visiting the blood bank.',
    status: 'Open',
    created_at: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
  },
];

export async function fetchBloodRequests(fallback = INITIAL_BLOOD_REQUESTS) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('blood_requests')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) return data;
  }

  await new Promise((resolve) => setTimeout(resolve, 150));
  return fallback;
}

export async function createBloodRequest(payload) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('blood_requests')
      .insert([payload])
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  }

  await new Promise((resolve) => setTimeout(resolve, 200));
  return {
    id: `req-${Date.now().toString().slice(-4)}`,
    status: 'Open',
    created_at: new Date().toISOString(),
    ...payload,
  };
}

export async function updateBloodRequestStatus(requestId, status) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('blood_requests')
      .update({ status })
      .eq('id', requestId)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  }

  await new Promise((resolve) => setTimeout(resolve, 150));
  return { id: requestId, status };
}

export async function submitSafetyReport(payload) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('reports')
      .insert([payload])
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  }

  await new Promise((resolve) => setTimeout(resolve, 150));
  return {
    id: `rep-${Date.now().toString().slice(-4)}`,
    status: 'Pending',
    created_at: new Date().toISOString(),
    ...payload,
  };
}

/**
 * Notification placeholder hook:
 * Finds matching available donors for a newly posted blood request.
 * Connect an Edge Function / WhatsApp / Email webhook here later without paid client SDKs.
 */
export function findMatchingDonorsForRequest(request, donors = []) {
  const compatible = BLOOD_COMPATIBILITY[request.blood_group] || [request.blood_group];
  return donors.filter(
    (d) =>
      d.availability &&
      compatible.includes(d.blood_group) &&
      d.city?.toLowerCase() === request.city?.toLowerCase()
  );
}
