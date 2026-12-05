/**
 * Public client config for docs.cc3po.com native forms.
 * The anon key is public by design; Row Level Security is the boundary.
 * On docs_feedback and docs_support_requests, anon may INSERT only and
 * cannot read, update, or delete rows (verified 2026-11-25).
 */
export const SUPABASE_URL = 'https://cdrcgmdvepxwsbqaifxv.supabase.co';
export const SUPABASE_ANON_KEY = 'sb_publishable_8Q0yJ7lJjq3AMsTyhbPxzA_ZX7eHnCT';
