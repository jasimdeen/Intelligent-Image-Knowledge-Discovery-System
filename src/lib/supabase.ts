import { createClient } from '@supabase/supabase-js';

const env = (import.meta as { env?: Record<string, string | undefined> }).env ?? {};
const supabaseUrl = env.VITE_SUPABASE_URL || 'https://twfxleodbhewtabvmumj.supabase.co';
const supabaseKey =
  env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_tqTtpZ8av_QQHXhvB3Ueqw_AU4nNbNe';

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});
