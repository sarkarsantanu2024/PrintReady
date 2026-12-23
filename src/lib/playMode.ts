/**
 * The Google Play app (`npm run build:play`, wrapped by Capacitor).
 *
 * It is a free, offline tool: no login, no plans, no payment, no Supabase.
 * Cards are read and laid out on the phone and nothing leaves it. A build-time
 * constant, so the web-only code (admin login, pricing, codes) is left out of
 * the Play bundle altogether.
 */
export const PLAY_BUILD = import.meta.env.VITE_PLAY_BUILD === '1';
