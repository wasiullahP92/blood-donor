/**
 * Local donor service operating on React Context / LocalStorage state.
 * Enforces privacy by stripping contact info when contact_consent is false.
 */

export async function fetchDonors(donorsList = []) {
  await new Promise((resolve) => setTimeout(resolve, 150));

  return donorsList.map((donor) => ({
    ...donor,
    phone: donor.contact_consent ? donor.phone : null,
    email: donor.contact_consent ? donor.email : null,
  }));
}

export async function fetchAllDonorsForAdmin(donorsList = []) {
  await new Promise((resolve) => setTimeout(resolve, 150));
  return donorsList;
}

export async function createDonor(payload) {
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
  await new Promise((resolve) => setTimeout(resolve, 180));
  return {
    id: donorId,
    updated_at: new Date().toISOString(),
    ...updates,
  };
}

export async function deleteDonorRecord() {
  await new Promise((resolve) => setTimeout(resolve, 180));
  return true;
}
