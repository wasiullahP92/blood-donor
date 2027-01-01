export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export const PAKISTANI_CITIES = [
  'Peshawar',
  'Mardan',
  'Swabi',
  'Nowshera',
  'Charsadda',
  'Kohat',
  'Islamabad',
  'Rawalpindi',
  'Lahore',
  'Karachi',
  'Faisalabad',
  'Multan',
  'Quetta',
  'Swat',
  'Other',
];

/**
 * Nearby city suggestions for helpful empty states.
 */
export const NEARBY_CITIES = {
  Peshawar: ['Nowshera', 'Charsadda', 'Mardan'],
  Mardan: ['Nowshera', 'Swabi', 'Charsadda'],
  Swabi: ['Mardan', 'Nowshera', 'Islamabad'],
  Nowshera: ['Peshawar', 'Mardan', 'Charsadda'],
  Charsadda: ['Peshawar', 'Mardan', 'Nowshera'],
  Kohat: ['Peshawar', 'Nowshera', 'Rawalpindi'],
  Islamabad: ['Rawalpindi', 'Swabi', 'Peshawar'],
  Rawalpindi: ['Islamabad', 'Lahore', 'Kohat'],
  Lahore: ['Faisalabad', 'Rawalpindi', 'Multan'],
  Karachi: ['Multan', 'Quetta', 'Lahore'],
  Faisalabad: ['Lahore', 'Multan', 'Islamabad'],
  Multan: ['Faisalabad', 'Lahore', 'Quetta'],
  Quetta: ['Multan', 'Karachi', 'Islamabad'],
  Swat: ['Mardan', 'Swabi', 'Peshawar'],
  Other: ['Peshawar', 'Islamabad', 'Lahore'],
};

/**
 * Interactive Blood Compatibility Map: Patient Group -> Compatible Donor Groups
 */
export const BLOOD_COMPATIBILITY = {
  'A+': ['A+', 'A-', 'O+', 'O-'],
  'A-': ['A-', 'O-'],
  'B+': ['B+', 'B-', 'O+', 'O-'],
  'B-': ['B-', 'O-'],
  'AB+': ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
  'AB-': ['A-', 'B-', 'AB-', 'O-'],
  'O+': ['O+', 'O-'],
  'O-': ['O-'],
};

const THREE_MONTHS_DAYS = 90;

/**
 * Checks whether a donor's last donation was less than 3 months (90 days) ago.
 * Returns { canDonate, availableAfterLabel }.
 */
export function evaluateSmartAvailability(donor) {
  if (!donor) return { canDonate: false, availableAfterLabel: null };

  const rawDate = donor.last_donated;
  if (rawDate && /^\d{4}-\d{2}-\d{2}/.test(rawDate)) {
    const lastDate = new Date(rawDate);
    if (!Number.isNaN(lastDate.getTime())) {
      const eligibleDate = new Date(lastDate);
      eligibleDate.setDate(eligibleDate.getDate() + THREE_MONTHS_DAYS);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (eligibleDate > today) {
        return {
          canDonate: false,
          availableAfterLabel: eligibleDate.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          }),
        };
      }
    }
  }

  return {
    canDonate: Boolean(donor.availability),
    availableAfterLabel: null,
  };
}

/**
 * Masks a phone number for public privacy when user is not signed in.
 */
export function maskPhone(phone = '') {
  if (!phone) return '';
  const clean = phone.trim();
  if (clean.length <= 6) return '••••••';
  return `${clean.slice(0, 4)} •••• ${clean.slice(-3)}`;
}

/**
 * Formats a WhatsApp URL safely for Pakistani or international numbers.
 */
export function buildWhatsAppUrl(phone = '', text = '') {
  const digits = phone.replace(/\D/g, '');
  const normalized = digits.startsWith('0') ? `92${digits.slice(1)}` : digits;
  const query = text ? `?text=${encodeURIComponent(text)}` : '';
  return `https://wa.me/${normalized}${query}`;
}
