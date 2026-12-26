import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';

export const INITIAL_CITIES = [
  { id: 'ct-01', city_name: 'Austin, TX', created_at: '2025-04-12T09:00:00.000Z' },
  { id: 'ct-02', city_name: 'Seattle, WA', created_at: '2025-06-19T14:20:00.000Z' },
  { id: 'ct-03', city_name: 'Chicago, IL', created_at: '2025-07-02T11:10:00.000Z' },
  { id: 'ct-04', city_name: 'Boston, MA', created_at: '2025-08-18T08:45:00.000Z' },
  { id: 'ct-05', city_name: 'Denver, CO', created_at: '2025-08-03T16:00:00.000Z' },
  { id: 'ct-06', city_name: 'San Jose, CA', created_at: '2025-09-11T10:15:00.000Z' },
  { id: 'ct-07', city_name: 'Portland, OR', created_at: '2026-12-01T09:00:00.000Z' },
];

export async function fetchCities(fallbackCities = INITIAL_CITIES) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('cities')
      .select('id, city_name, created_at')
      .order('city_name', { ascending: true });

    if (!error && data) return data;
  }

  await new Promise((resolve) => setTimeout(resolve, 120));
  return fallbackCities;
}

export async function createCity(cityName) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('cities')
      .insert([{ city_name: cityName.trim() }])
      .select()
      .single();

    if (!error && data) return data;
  }

  await new Promise((resolve) => setTimeout(resolve, 150));
  return {
    id: `ct-${Date.now().toString().slice(-4)}`,
    city_name: cityName.trim(),
    created_at: new Date().toISOString(),
  };
}

export async function updateCityRecord(cityId, cityName) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('cities')
      .update({ city_name: cityName.trim() })
      .eq('id', cityId)
      .select()
      .single();

    if (!error && data) return data;
  }

  await new Promise((resolve) => setTimeout(resolve, 150));
  return { id: cityId, city_name: cityName.trim() };
}

export async function deleteCityRecord(cityId) {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('cities').delete().eq('id', cityId);
    if (!error) return true;
  }

  await new Promise((resolve) => setTimeout(resolve, 150));
  return true;
}
