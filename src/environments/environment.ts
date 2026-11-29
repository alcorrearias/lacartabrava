import type { AppEnvironment } from './environment.model';

/**
 * Production Supabase configuration.
 * Replace the placeholders below with your Supabase Project URL and Anon/Publishable key
 * from https://supabase.com/dashboard/project/_/settings/api
 */
export const environment: AppEnvironment = {
  production: true,
  supabaseUrl: 'https://YOUR-PROJECT-REF.supabase.co',
  supabaseAnonKey: 'YOUR-SUPABASE-ANON-KEY',
};
