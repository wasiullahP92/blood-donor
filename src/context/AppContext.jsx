import { createContext, useContext, useEffect, useMemo, useState } from 'react';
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
import { readStorage, writeStorage } from '../utils/storage';

const AppContext = createContext(null);

const DONORS_KEY = 'lifedrop_donors';
const USERS_KEY = 'lifedrop_users';
const CITIES_KEY = 'lifedrop_cities';
const LOGS_KEY = 'lifedrop_activity_logs';

const INITIAL_ACTIVITY_LOGS = [
  {
    id: 'log-1',
    admin_id: 'adm-01',
    action: 'donor_created',
    description: 'Created donor record for Lucas Morales (O+)',
    created_at: '2026-12-23T09:15:00.000Z',
  },
  {
    id: 'log-2',
    admin_id: 'adm-02',
    action: 'availability_changed',
    description: 'Changed Daniel Brooks (B+) availability to Unavailable',
    created_at: '2026-12-23T11:40:00.000Z',
  },
  {
    id: 'log-3',
    admin_id: 'adm-01',
    action: 'donor_updated',
    description: 'Updated profile details for Maya Patel (A-)',
    created_at: '2026-12-22T16:20:00.000Z',
  },
  {
    id: 'log-4',
    admin_id: 'adm-01',
    action: 'admin_login',
    description: 'Signed in to LifeDrop Admin Console',
    created_at: '2026-12-22T08:55:00.000Z',
  },
  {
    id: 'log-5',
    admin_id: 'adm-01',
    action: 'account_change',
    description: 'Deactivated admin account for Elena Rostova',
    created_at: '2026-12-20T14:10:00.000Z',
  },
];

export function AppProvider({ children }) {
  const [donors, setDonors] = useState(() => readStorage(DONORS_KEY, INITIAL_DONORS));
  const [userProfiles, setUserProfiles] = useState(() =>
    readStorage(USERS_KEY, INITIAL_USER_PROFILES)
  );
  const [cities, setCities] = useState(() => readStorage(CITIES_KEY, INITIAL_CITIES));
  const [activityLogs, setActivityLogs] = useState(() =>
    readStorage(LOGS_KEY, INITIAL_ACTIVITY_LOGS)
  );

  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [theme, setTheme] = useState(() => readStorage('lifedrop_theme', 'light'));

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    writeStorage('lifedrop_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Sync collections to LocalStorage on change
  useEffect(() => {
    writeStorage(DONORS_KEY, donors);
  }, [donors]);

  useEffect(() => {
    writeStorage(USERS_KEY, userProfiles);
  }, [userProfiles]);

  useEffect(() => {
    writeStorage(CITIES_KEY, cities);
  }, [cities]);

  useEffect(() => {
    writeStorage(LOGS_KEY, activityLogs);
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
      fetchDonors(INITIAL_DONORS).then((remoteDonors) => {
        if (mounted && remoteDonors.length > 0) setDonors(remoteDonors);
      });
      fetchCities(INITIAL_CITIES).then((remoteCities) => {
        if (mounted && remoteCities.length > 0) setCities(remoteCities);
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
    // Prevent client-side self-escalation of role or permissions
    const { role: _r, permissions: _p, ...safeUpdates } = updates;
    setUser((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...safeUpdates };
      writeStorage('lifedrop_session', next);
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
      id: `dn-${Date.now().toString().slice(-4)}`,
      user_id: newDonor.user_id || user?.id || `usr-${Date.now().toString().slice(-4)}`,
      verified: false,
      donations_count: 0,
      last_donated: 'First-time donor',
      created_at: now,
      updated_at: now,
      ...newDonor,
    };
    setDonors((prev) => [donorRecord, ...prev]);

    // Ensure donor city exists in cities list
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

  // Donors can only view/edit their own donor record (matched by user_id or email)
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

  const stats = useMemo(() => {
    const availableDonors = donors.filter((d) => d.availability).length;
    const verifiedDonors = donors.filter((d) => d.verified).length;
    const citiesCovered = new Set([
      ...cities.map((c) => c.city_name.trim()),
      ...donors.map((d) => d.city.trim()),
    ]).size;

    return {
      totalDonors: donors.length,
      availableDonors,
      verifiedDonors,
      citiesCovered,
    };
  }, [donors, cities]);

  const value = {
    donors,
    userProfiles,
    adminAccounts: userProfiles.filter(
      (u) => u.role === 'Super Admin' || u.role === 'Admin'
    ),
    cities,
    activityLogs,
    stats,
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
