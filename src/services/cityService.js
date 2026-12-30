import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';
import { PAKISTANI_CITIES } from '../utils/donorUtils';

export const INITIAL_CITIES = PAKISTANI_CITIES.map((name, idx) => ({
  id: `ct-${String(idx + 1).padStart(2, '0')}`,
  city_name: name,
  created_at: '2026-01-01T09:00:00.000Z',
}));

export async function fetchCities(fallbackCities = INITIAL_CITIES) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('cities')
      .select('id, city_name, created_at')
      .order('city_name', { ascending: true });

    if (error) throw new Error(error.message);
    return data || [];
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

    if (error) throw new Error(error.message);
    return data;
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

    if (error) throw new Error(error.message);
    return data;
  }

  await new Promise((resolve) => setTimeout(resolve, 150));
  return { id: cityId, city_name: cityName.trim() };
}

export async function deleteCityRecord(cityId) {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('cities').delete().eq('id', cityId);
    if (error) throw new Error(error.message);
    return true;
  }

  await new Promise((resolve) => setTimeout(resolve, 150));
  return true;
}
