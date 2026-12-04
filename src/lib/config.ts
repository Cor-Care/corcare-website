// Clinic-wide constants — real values from the doctor's intake form
// (19 Aug 2026, Dr Zeeshan Malik) + address supplied by Baqir 20 Aug 2026.
export const clinic = {
  // Canonical origin for metadata, sitemap, robots, and JSON-LD.
  // Live on thecorcare.com since Sep 2026; the apex 308s to www, so www is canonical.
  siteUrl: 'https://www.thecorcare.com',
  brandName: 'Cor Care',
  city: 'Lahore',
  doctorName: 'Dr. Zeeshan Malik',
  doctorCreds: 'MBBS, FCPS (Cardiology) · Consultant Interventional Cardiologist',
  pmdcNumber: '45087-P',
  // One clinic number for calls and WhatsApp, set by the owner 4 Dec 2026
  // (was 0326 2000341 to call, 0331 2000311 on WhatsApp). Dr. Zeeshan's own
  // number stays only on card.thecorcare.com.
  phone: '+92 325 6965662',
  phoneHref: 'tel:+923256965662',
  whatsappHref: 'https://wa.me/923256965662',
  whatsappDisplay: '+92 325 6965662',
  email: 'care@thecorcare.com',
  emergencyNumber: '1122',
  emergencyHref: 'tel:1122',
  address: '67 CCA, Block A, Khayaban-e-Amin, Lahore',
  hoursLine: 'MON–SAT 14:00–21:00 · KHAYABAN-E-AMIN, LAHORE',
  hoursShort: '2–9 pm',
  consultationFee: 'Rs 3,000',
  followUpDays: '5',
  portalUrl: 'https://portal.thecorcare.com',
  appUrl: '/app',
  // keep in sync: website / portal / app
  accountDeletionDays: 30,
} as const;

// Official social profiles, supplied 19 Nov 2026; Instagram and X added
// 25 Nov 2026; Instagram changed to @corcare.official 3 Dec 2026. Shown in
// the footer and listed as `sameAs` in the homepage
// JSON-LD, so each entry must be the profile itself (not a post or photo).
// The footer shows each as its official logo (components/SocialIcon.tsx).
export const socialLinks = [
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61596829883145' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/corcare.official/' },
  { id: 'x', label: 'X', href: 'https://x.com/thecorcare' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/145456710/' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@thecorcare' },
  { id: 'google', label: 'Google reviews', href: 'https://share.google/PMjX2JtWbVUBBBSXw' },
] as const;
