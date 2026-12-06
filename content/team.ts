export type Person = { name: string; role: string; photoAlt?: string };

export const founderTrustees: Person[] = [
  { name: "M.R. Sreenivasa Rao", role: "Founder trustee" },
  { name: "B.K. Thirumalama", role: "Founder trustee" },
  { name: "Dr. G. Raghava", role: "Founder trustee" },
  { name: "Capt. Dr. K. Thimmappiah", role: "Founder trustee" },
  { name: "Dr. Padma Embar", role: "Founder trustee" },
];

/** TBC: full list of current trustees (2026–27). */
export const currentTrustees: Person[] = [
  { name: "Dr. Prakash Vasu", role: "Hon. President" },
  { name: "Trustee name", role: "Hon. Secretary" },
  { name: "Trustee name", role: "Hon. Treasurer" },
  { name: "Trustee name", role: "Trustee" },
];

/** TBC: 13 staff members plus the physiotherapist and speech therapist. */
export const staff: Person[] = [
  { name: "Staff name", role: "Head teacher" },
  { name: "Staff name", role: "Physiotherapist" },
  { name: "Staff name", role: "Speech therapist" },
  { name: "Staff name", role: "Special educator" },
  { name: "Staff name", role: "Special educator" },
  { name: "Staff name", role: "Special educator" },
  { name: "Staff name", role: "Special educator" },
  { name: "Staff name", role: "Vocational instructor" },
  { name: "Staff name", role: "Vocational instructor" },
  { name: "Staff name", role: "Office administrator" },
  { name: "Staff name", role: "Support staff" },
  { name: "Staff name", role: "Support staff" },
];
