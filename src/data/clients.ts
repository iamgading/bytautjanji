import { DEMO_INVITATIONS, type InvitationData } from './invitations';

/**
 * Daftar undangan KLIEN SUNGGUHAN yang dipublikasikan di rute bersih /u/[slug].
 * Contoh: tautjanji.id/u/nadia-raka?to=Bapak+Hendra
 *
 * Setiap kali ada order baru masuk, cukup tambahkan 1 objek baru di array ini
 * (atau ganti sumbernya dari database Supabase pada Fase SaaS nanti).
 */
export const CLIENT_INVITATIONS: InvitationData[] = [
  {
    ...DEMO_INVITATIONS[0],
    slug: 'nadia-raka',
  },
];
