import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Edit3,
  MapPin,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  Heading,
  Input,
  Text,
} from '../../components/common';
import { useAppContext } from '../../context/AppContext';
import {
  createCity,
  deleteCityRecord,
  fetchCities,
  updateCityRecord,
} from '../../services/cityService';

export function AdminCitiesPage() {
  const {
    donors,
    cities: contextCities,
    addCity,
    updateCity,
    deleteCity,
  } = useAppContext();

  const [cityList, setCityList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const [cityModal, setCityModal] = useState({ open: false, mode: 'add', city: null });
  const [cityNameInput, setCityNameInput] = useState('');
  const [cityInputError, setCityInputError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);

    fetchCities(contextCities)
      .then((data) => {
        if (active) setCityList(data);
      })
      .catch((err) => {
        if (active) setErrorMessage(err.message || 'Failed to load cities.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [contextCities]);

  const enrichedCities = useMemo(() => {
    const donorMap = new Map();

    donors.forEach((d) => {
      const key = d.city.trim();
      const entry = donorMap.get(key) || { total: 0, available: 0 };
      entry.total += 1;
      if (d.availability) entry.available += 1;
      donorMap.set(key, entry);
    });

    const merged = [...cityList];
    donorMap.forEach((_counts, cityName) => {
      if (!merged.some((c) => c.city_name.toLowerCase() === cityName.toLowerCase())) {
        merged.push({
          id: `ct-dyn-${cityName}`,
          city_name: cityName,
          created_at: new Date().toISOString(),
        });
      }
    });

    return merged
      .map((city) => {
        const counts = donorMap.get(city.city_name) || { total: 0, available: 0 };
        return {
          ...city,
          donorCount: counts.total,
          availableCount: counts.available,
        };
      })
      .sort(
        (a, b) => b.donorCount - a.donorCount || a.city_name.localeCompare(b.city_name)
      );
  }, [cityList, donors]);

  const filteredCities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enrichedCities.filter((c) => !q || c.city_name.toLowerCase().includes(q));
  }, [enrichedCities, searchQuery]);

  const openAddModal = () => {
    setCityNameInput('');
    setCityInputError('');
    setCityModal({ open: true, mode: 'add', city: null });
  };

  const openEditModal = (city) => {
    setCityNameInput(city.city_name);
    setCityInputError('');
    setCityModal({ open: true, mode: 'edit', city });
  };

  const handleSaveCity = async (e) => {
    e.preventDefault();
    const trimmed = cityNameInput.trim();
    if (!trimmed || trimmed.length < 2) {
      setCityInputError('Please enter a valid city name (at least 2 characters).');
      return;
    }

    const duplicate = enrichedCities.some(
      (c) =>
        c.city_name.toLowerCase() === trimmed.toLowerCase() &&
        c.id !== cityModal.city?.id
    );
    if (duplicate) {
      setCityInputError('This city already exists in the directory.');
      return;
    }

    setActionLoading(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      if (cityModal.mode === 'add') {
        const created = await createCity(trimmed);
        addCity(created);
        setSuccessMessage(`City "${created.city_name}" added.`);
      } else if (cityModal.city) {
        await updateCityRecord(cityModal.city.id, trimmed);
        updateCity(cityModal.city.id, cityModal.city.city_name, trimmed);
        setSuccessMessage(`City updated to "${trimmed}".`);
      }
      setCityModal({ open: false, mode: 'add', city: null });
    } catch (err) {
      setErrorMessage(err.message || 'Could not save city.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget || deleteTarget.donorCount > 0) return;

    setActionLoading(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      await deleteCityRecord(deleteTarget.id);
      deleteCity(deleteTarget.id);
      setSuccessMessage(`Unused city "${deleteTarget.city_name}" deleted.`);
      setDeleteTarget(null);
    } catch (err) {
      setErrorMessage(err.message || 'Could not delete city.');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <Text variant="muted">
            Manage registered cities. Donor counts update automatically from donor
            records.
          </Text>
        </div>
        <Button leftIcon={Plus} onClick={openAddModal}>
          Add New City
        </Button>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-xl border border-[#D62839]/30 bg-[#FFF1F2] px-4 py-3 text-sm font-medium text-[#D62839]"
        >
          <span>{errorMessage}</span>
          <button
            type="button"
            onClick={() => setErrorMessage('')}
            className="cursor-pointer"
            aria-label="Dismiss error"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {successMessage && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 animate-[var(--animate-fade-in)]"
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {successMessage}
          </span>
          <button
            type="button"
            onClick={() => setSuccessMessage('')}
            className="cursor-pointer"
            aria-label="Dismiss notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <Card>
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="w-full sm:max-w-sm">
            <Input
              label="Search Cities"
              placeholder="Search by city name..."
              leftIcon={Search}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Text variant="caption" className="font-medium text-[#202431]">
            {filteredCities.length} {filteredCities.length === 1 ? 'city' : 'cities'} listed
          </Text>
        </div>
      </Card>

      <Card padding="p-0" className="overflow-hidden">
        {loading ? (
          <div className="space-y-3 p-6 animate-pulse">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="h-11 rounded-xl bg-[#F3F4F6]" />
            ))}
          </div>
        ) : filteredCities.length === 0 ? (
          <div className="py-12 text-center">
            <MapPin className="mx-auto mb-2 h-8 w-8 text-[#777777]" />
            <Heading as="h3" size="h4">
              No cities found
            </Heading>
            <Text variant="muted" className="mt-1">
              Try a different search term or add a new city.
            </Text>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E5E7EB] bg-[#F8F9FB] text-xs uppercase text-[#777777]">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">City Name</th>
                  <th className="px-5 py-3.5 font-semibold">Registered Donors</th>
                  <th className="px-5 py-3.5 font-semibold">Available Donors</th>
                  <th className="px-5 py-3.5 font-semibold">Added</th>
                  <th className="px-5 py-3.5 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] bg-white">
                {filteredCities.map((city) => {
                  const isUnused = city.donorCount === 0;
                  return (
                    <tr key={city.id} className="hover:bg-[#F8F9FB]/70">
                      <td className="px-5 py-4 font-semibold text-[#202431]">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF1F2] text-[#D62839]">
                            <MapPin className="h-4 w-4" />
                          </span>
                          <span>{city.city_name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <Badge variant={city.donorCount > 0 ? 'primary' : 'neutral'}>
                          {city.donorCount} {city.donorCount === 1 ? 'donor' : 'donors'}
                        </Badge>
                      </td>
                      <td className="px-5 py-4">
                        <Badge variant={city.availableCount > 0 ? 'success' : 'neutral'} dot>
                          {city.availableCount} available
                        </Badge>
                      </td>
                      <td className="px-5 py-4 text-xs text-[#777777]">
                        {city.created_at?.split('T')[0]}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditModal(city)}
                            title="Edit City"
                            aria-label={`Edit ${city.city_name}`}
                            className="rounded-lg p-1.5 text-[#777777] hover:bg-[#FFF1F2] hover:text-[#D62839] cursor-pointer"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>

                          <button
                            type="button"
                            disabled={!isUnused}
                            onClick={() => isUnused && setDeleteTarget(city)}
                            title={
                              isUnused
                                ? 'Delete Unused City'
                                : 'Cannot delete a city with registered donors'
                            }
                            aria-label={`Delete ${city.city_name}`}
                            className={`rounded-lg p-1.5 ${
                              isUnused
                                ? 'text-[#777777] hover:bg-[#FFF1F2] hover:text-[#D62839] cursor-pointer'
                                : 'text-[#D1D5DB] cursor-not-allowed'
                            }`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {cityModal.open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#202431]/45 p-4 backdrop-blur-xs animate-[var(--animate-fade-in)]"
          role="dialog"
          aria-modal="true"
        >
          <Card className="w-full max-w-md space-y-4">
            <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
              <Heading as="h2" size="h4">
                {cityModal.mode === 'edit' ? 'Edit City' : 'Add New City'}
              </Heading>
              <button
                type="button"
                onClick={() => setCityModal({ open: false, mode: 'add', city: null })}
                className="rounded-lg p-1.5 text-[#777777] hover:bg-[#F3F4F6] cursor-pointer"
                aria-label="Close city modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveCity} noValidate className="space-y-4">
              <Input
                label="City Name"
                placeholder="e.g. Portland, OR"
                leftIcon={MapPin}
                value={cityNameInput}
                onChange={(e) => {
                  setCityNameInput(e.target.value);
                  setCityInputError('');
                }}
                error={cityInputError}
                required
              />

              <div className="flex justify-end gap-2.5">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setCityModal({ open: false, mode: 'add', city: null })}
                  disabled={actionLoading}
                >
                  Cancel
                </Button>
                <Button type="submit" loading={actionLoading}>
                  {cityModal.mode === 'edit' ? 'Save City' : 'Add City'}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#202431]/45 p-4 backdrop-blur-xs animate-[var(--animate-fade-in)]"
          role="dialog"
          aria-modal="true"
        >
          <Card className="w-full max-w-md space-y-4">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF1F2] text-[#D62839]">
                <AlertTriangle className="h-5 w-5" />
              </span>
              <div>
                <Heading as="h3" size="h4">
                  Delete Unused City?
                </Heading>
                <Text variant="muted" className="mt-1">
                  Are you sure you want to remove{' '}
                  <strong>{deleteTarget.city_name}</strong> from the directory? This city
                  has 0 registered donors.
                </Text>
              </div>
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <Button
                variant="outline"
                onClick={() => setDeleteTarget(null)}
                disabled={actionLoading}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                loading={actionLoading}
                onClick={handleConfirmDelete}
              >
                Delete City
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
