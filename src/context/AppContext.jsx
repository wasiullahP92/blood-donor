import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DEMO_DONORS, DEMO_REQUESTS, SHOW_DEMO_DATA } from '../data/demoData';
import { INITIAL_DONORS } from '../data/mockDonors';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';
import { INITIAL_USER_PROFILES } from '../services/adminUserService';
import {
  getCurrentSessionUser,
  requestPasswordReset,
  signInWithEmail,
  signOutUser,
  signUpWithEmail,
} from '../services/authService';
import { fetchCities, INITIAL_CITIES } from '../services/cityService';
import { fetchDonors } from '../services/donorService';
import {
  createBloodRequest,
  fetchBloodRequests,
  INITIAL_BLOOD_REQUESTS,
  updateBloodRequestStatus,
} from '../services/requestService';
import { evaluateSmartAvailability } from '../utils/donorUtils';
import { readStorage, writeStorage } from '../utils/storage';

const AppContext = createContext(null);

const DONORS_KEY = 'lifedrop_donors';
const USERS_KEY = 'lifedrop_users';
const CITIES_KEY = 'lifedrop_cities';
const REQUESTS_KEY = 'lifedrop_requests';
const LOGS_KEY = 'lifedrop_activity_logs';

function mergeDonorsWithDemo(remoteDonors = []) {
  const list = Array.isArray(remoteDonors) ? remoteDonors : [];
  if (!SHOW_DEMO_DATA) return list.filter((d) => !d.is_demo);
  if (list.some((d) => d.is_demo)) return list;
  return [...list, ...DEMO_DONORS];
}

function mergeRequestsWithDemo(remoteReqs = []) {
  const list = Array.isArray(remoteReqs) ? remoteReqs : [];
  if (!SHOW_DEMO_DATA) return list.filter((r) => !r.is_demo);
  if (list.some((r) => r.is_demo)) return list;
  return [...list, ...DEMO_REQUESTS];
}

export function AppProvider({ children }) {
  // When Supabase is configured, start empty and load real DB rows; otherwise use local fallback
  const [donors, setDonors] = useState(() =>
    isSupabaseConfigured
      ? []
      : mergeDonorsWithDemo(readStorage(DONORS_KEY, SHOW_DEMO_DATA ? DEMO_DONORS : INITIAL_DONORS))
  );
  const [donorsLoading, setDonorsLoading] = useState(isSupabaseConfigured);

  const [userProfiles, setUserProfiles] = useState(() =>
    isSupabaseConfigured ? [] : readStorage(USERS_KEY, INITIAL_USER_PROFILES)
  );
  const [cities, setCities] = useState(() =>
    isSupabaseConfigured ? INITIAL_CITIES : readStorage(CITIES_KEY, INITIAL_CITIES)
  );
  const [requests, setRequests] = useState(() =>
    isSupabaseConfigured
      ? []
      : mergeRequestsWithDemo(
          readStorage(REQUESTS_KEY, SHOW_DEMO_DATA ? DEMO_REQUESTS : INITIAL_BLOOD_REQUESTS)
        )
  );
  const [activityLogs, setActivityLogs] = useState(() =>
    isSupabaseConfigured ? [] : readStorage(LOGS_KEY, [])
  );

  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [theme, setTheme] = useState(() => readStorage('lifedrop_theme', 'dark'));

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    writeStorage('lifedrop_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Persist locally only when running without Supabase
  useEffect(() => {
    if (!isSupabaseConfigured) writeStorage(DONORS_KEY, donors);
  }, [donors]);

  useEffect(() => {
    if (!isSupabaseConfigured) writeStorage(USERS_KEY, userProfiles);
  }, [userProfiles]);

  useEffect(() => {
    if (!isSupabaseConfigured) writeStorage(CITIES_KEY, cities);
  }, [cities]);

  useEffect(() => {
    if (!isSupabaseConfigured) writeStorage(REQUESTS_KEY, requests);
  }, [requests]);

  useEffect(() => {
    if (!isSupabaseConfigured) writeStorage(LOGS_KEY, activityLogs);
  }, [activityLogs]);

  // Restore session & load initial Supabase data on mount
  useEffect(() => {
    let mounted = true;
    getCurrentSessionUser()
      .then((sessionUser) => {
        if (mounted) setUser(sessionUser);
      })
      .finally(() => {
        if (mounted) setAuthLoading(false);
      });

    if (isSupabaseConfigured && supabase) {
      setDonorsLoading(true);
      fetchDonors([])
        .then((remoteDonors) => {
          if (mounted) setDonors(mergeDonorsWithDemo(remoteDonors));
        })
        .catch(() => {
          if (mounted) setDonors(mergeDonorsWithDemo([]));
        })
        .finally(() => {
          if (mounted) setDonorsLoading(false);
        });

      fetchCities(INITIAL_CITIES)
        .then((remoteCities) => {
          if (mounted && remoteCities.length > 0) setCities(remoteCities);
        })
        .catch(() => {});

      fetchBloodRequests([])
        .then((remoteReqs) => {
          if (mounted) setRequests(mergeRequestsWithDemo(remoteReqs));
        })
        .catch(() => {
          if (mounted) setRequests(mergeRequestsWithDemo([]));
        });

      const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
        if (!mounted) return;
        if (!session?.user) {
          setUser(null);
        } else {
          getCurrentSessionUser().then((profile) => {
            if (mounted) setUser(profile);
          });
        }
      });

      return () => {
        mounted = false;
        listener?.subscription?.unsubscribe();
      };
    }

    return () => {
      mounted = false;
    };
  }, []);

  const recordActivity = (action, description, actorId) => {
    const newLog = {
      id: `log-${Date.now().toString().slice(-5)}`,
      admin_id: actorId || user?.id || 'adm-01',
      action,
      description,
      created_at: new Date().toISOString(),
    };
    setActivityLogs((prev) => [newLog, ...prev]);

    if (isSupabaseConfigured && supabase && user?.id) {
      supabase
        .from('activity_logs')
        .insert([{ admin_id: user.id, action, description }])
        .then(() => {});
    }
  };

  const signIn = async (credentials) => {
    const loggedInUser = await signInWithEmail(credentials);
    setUser(loggedInUser);
    if (loggedInUser.role === 'Admin' || loggedInUser.role === 'Super Admin') {
      recordActivity('admin_login', 'Signed in to LifeDrop Admin Console', loggedInUser.id);
    }
    return loggedInUser;
  };

  const registerUser = async ({ fullName, email, password }) => {
    const newUser = await signUpWithEmail({ full_name: fullName, email, password });
    setUser(newUser);
    setUserProfiles((prev) => [
      {
        id: newUser.id,
        full_name: newUser.full_name,
        email: newUser.email,
        role: newUser.role,
        permissions: [],
        active: true,
        created_at: newUser.created_at,
      },
      ...prev,
    ]);
    return newUser;
  };

  const sendPasswordReset = async (email) => requestPasswordReset(email);

  const logout = async () => {
    await signOutUser();
    setUser(null);
  };

  const updateUserAccount = (updates) => {
    const { role: _r, permissions: _p, ...safeUpdates } = updates;
    setUser((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...safeUpdates };
      if (!isSupabaseConfigured) writeStorage('lifedrop_session', next);
      return next;
    });
    if (user?.id) {
      setUserProfiles((prev) =>
        prev.map((u) => (u.id === user.id ? { ...u, ...safeUpdates } : u))
      );
    }
  };

  const addDonor = (newDonor) => {
    const now = new Date().toISOString();
    const donorRecord = {
      id: newDonor.id || `dn-${Date.now().toString().slice(-4)}`,
      user_id: newDonor.user_id || user?.id || null,
      verified: Boolean(newDonor.verified),
      donations_count: newDonor.donations_count ?? 0,
      last_donated: newDonor.last_donated || 'First-time donor',
      created_at: newDonor.created_at || now,
      updated_at: newDonor.updated_at || now,
      ...newDonor,
    };
    setDonors((prev) => [donorRecord, ...prev]);

    if (
      donorRecord.city &&
      !cities.some(
        (c) => c.city_name.toLowerCase() === donorRecord.city.trim().toLowerCase()
      )
    ) {
      setCities((prev) => [
        ...prev,
        {
          id: `ct-${Date.now().toString().slice(-4)}`,
          city_name: donorRecord.city.trim(),
          created_at: now,
        },
      ]);
    }

    recordActivity(
      'donor_created',
      `Created donor record for ${donorRecord.full_name} (${donorRecord.blood_group})`
    );
    return donorRecord;
  };

  const updateDonor = (donorId, updates) => {
    const existing = donors.find((d) => d.id === donorId);
    const now = new Date().toISOString();
    setDonors((prev) =>
      prev.map((donor) =>
        donor.id === donorId ? { ...donor, ...updates, updated_at: now } : donor
      )
    );

    if (
      existing &&
      updates.availability !== undefined &&
      updates.availability !== existing.availability &&
      Object.keys(updates).length === 1
    ) {
      recordActivity(
        'availability_changed',
        `Changed ${existing.full_name} (${existing.blood_group}) availability to ${
          updates.availability ? 'Available' : 'Unavailable'
        }`
      );
    } else if (existing) {
      recordActivity(
        'donor_updated',
        `Updated donor record for ${updates.full_name || existing.full_name}`
      );
    }
  };

  const deleteDonor = (donorId) => {
    const existing = donors.find((d) => d.id === donorId);
    setDonors((prev) => prev.filter((donor) => donor.id !== donorId));
    if (existing) {
      recordActivity(
        'donor_deleted',
        `Deleted donor record for ${existing.full_name} (${existing.blood_group})`
      );
    }
  };

  const addBloodRequest = async (payload) => {
    const created = await createBloodRequest({
      ...payload,
      created_by: user?.id || null,
    });
    setRequests((prev) => [created, ...prev]);
    return created;
  };

  const setRequestStatus = async (requestId, status) => {
    await updateBloodRequestStatus(requestId, status);
    setRequests((prev) =>
      prev.map((r) => (r.id === requestId ? { ...r, status } : r))
    );
  };

  const addCity = (cityRecord) => {
    setCities((prev) => [...prev, cityRecord]);
    recordActivity('account_change', `Added city "${cityRecord.city_name}"`);
  };

  const updateCity = (cityId, oldName, newName) => {
    setCities((prev) =>
      prev.map((c) => (c.id === cityId ? { ...c, city_name: newName } : c))
    );
    if (oldName && oldName !== newName) {
      setDonors((prev) =>
        prev.map((d) => (d.city === oldName ? { ...d, city: newName } : d))
      );
    }
    recordActivity('account_change', `Renamed city "${oldName}" to "${newName}"`);
  };

  const deleteCity = (cityId) => {
    const target = cities.find((c) => c.id === cityId);
    setCities((prev) => prev.filter((c) => c.id !== cityId));
    if (target) {
      recordActivity('account_change', `Deleted unused city "${target.city_name}"`);
    }
  };

  const addAdminAccount = (account) => {
    setUserProfiles((prev) => [account, ...prev]);
    recordActivity(
      'account_change',
      `Added ${account.role} account for ${account.full_name} (${account.email})`
    );
  };

  const updateAdminAccount = (accountId, updates) => {
    const target = userProfiles.find((a) => a.id === accountId);
    setUserProfiles((prev) =>
      prev.map((acc) => (acc.id === accountId ? { ...acc, ...updates } : acc))
    );
    if (target) {
      const actionLabel =
        updates.active !== undefined && Object.keys(updates).length === 1
          ? `${updates.active ? 'Activated' : 'Deactivated'} admin account for ${target.full_name}`
          : `Updated role/permissions for ${target.full_name}`;
      recordActivity('account_change', actionLabel);
    }
  };

  const currentDonor = useMemo(() => {
    if (!user) return null;
    return (
      donors.find(
        (d) =>
          d.user_id === user.id ||
          (user.email && d.email?.toLowerCase() === user.email.toLowerCase())
      ) || null
    );
  }, [donors, user]);

  const isAuthenticated = Boolean(user);
  const isSuperAdmin = user?.role === 'Super Admin';
  const isAdmin = user?.role === 'Admin' || user?.role === 'Super Admin';

  // Stats computed strictly from real donor records so counts & dropdowns always match
  const stats = useMemo(() => {
    const availableDonors = donors.filter(
      (d) => evaluateSmartAvailability(d).canDonate
    ).length;
    const verifiedDonors = donors.filter((d) => d.verified).length;
    const activeDonorCities = new Set(
      donors.map((d) => d.city?.trim()).filter(Boolean)
    );
    const activeGroups = new Set(donors.map((d) => d.blood_group).filter(Boolean));
    const openRequests = requests.filter((r) => r.status === 'Open').length;

    return {
      totalDonors: donors.length,
      availableDonors,
      verifiedDonors,
      citiesCovered: activeDonorCities.size,
      activeBloodGroups: activeGroups.size,
      openRequests,
    };
  }, [donors, requests]);

  const value = {
    donors,
    donorsLoading,
    userProfiles,
    adminAccounts: userProfiles.filter(
      (u) => u.role === 'Super Admin' || u.role === 'Admin'
    ),
    cities,
    requests,
    activityLogs,
    stats,
    showDemoData: SHOW_DEMO_DATA,
    hasDemoData:
      SHOW_DEMO_DATA &&
      (donors.some((d) => d.is_demo) || requests.some((r) => r.is_demo)),
    user,
    authLoading,
    theme,
    toggleTheme,
    isAuthenticated,
    isAdmin,
    isSuperAdmin,
    signIn,
    registerUser,
    sendPasswordReset,
    logout,
    updateUserAccount,
    recordActivity,
    currentDonor,
    addDonor,
    updateDonor,
    deleteDonor,
    addBloodRequest,
    setRequestStatus,
    addCity,
    updateCity,
    deleteCity,
    addAdminAccount,
    updateAdminAccount,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used inside an AppProvider');
  }
  return context;
}
