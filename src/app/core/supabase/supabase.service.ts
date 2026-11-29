import { Injectable, computed, signal } from '@angular/core';
import {
  AuthChangeEvent,
  AuthResponse,
  Provider,
  Session,
  SupabaseClient,
  User,
  createClient,
} from '@supabase/supabase-js';
import { environment } from '../../../environments/environment';

export interface UserProfile {
  id: string;
  first_name?: string | null;
  last_name?: string | null;
  role_label?: string | null;
  newsletter_opt_in?: boolean | null;
  avatar_url?: string | null;
  updated_at?: string;
}

export interface ContactSubmission {
  name?: string;
  email: string;
  subject?: string;
  message?: string;
  source_page?: string;
  metadata?: Record<string, unknown>;
}

export interface OperationResult<T = unknown> {
  ok: boolean;
  demoMode?: boolean;
  data?: T;
  error?: string;
}

@Injectable({ providedIn: 'root' })
export class SupabaseService {
  private readonly _client: SupabaseClient | null;
  private readonly _session = signal<Session | null>(null);
  private readonly _loading = signal<boolean>(true);
  private readonly _configured = signal<boolean>(false);

  readonly session = this._session.asReadonly();
  readonly user = computed<User | null>(() => this._session()?.user ?? null);
  readonly isAuthenticated = computed<boolean>(() => this._session() !== null);
  readonly loading = this._loading.asReadonly();
  readonly isConfigured = this._configured.asReadonly();

  constructor() {
    const url = (environment.supabaseUrl ?? '').trim();
    const key = (environment.supabaseAnonKey ?? '').trim();
    const isValidConfig =
      url.length > 0 &&
      key.length > 0 &&
      !url.includes('YOUR-PROJECT-REF') &&
      !key.includes('YOUR-SUPABASE-ANON-KEY') &&
      /^https?:\/\//i.test(url);

    this._configured.set(isValidConfig);

    if (isValidConfig) {
      this._client = createClient(url, key, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
        },
      });
      void this.initAuthListener();
    } else {
      this._client = null;
      this._loading.set(false);
    }
  }

  /**
   * Direct access to the underlying Supabase client (throws if env vars are placeholders).
   */
  get client(): SupabaseClient {
    if (!this._client) {
      throw new Error(
        'Supabase is not configured yet. Set supabaseUrl and supabaseAnonKey in src/environments/environment.development.ts'
      );
    }
    return this._client;
  }

  /**
   * Convenience wrapper for Supabase table queries.
   */
  from(table: string) {
    return this.client.from(table);
  }

  /**
   * Convenience wrapper for Supabase Storage buckets.
   */
  get storage() {
    return this.client.storage;
  }

  private async initAuthListener(): Promise<void> {
    if (!this._client) return;
    try {
      const { data } = await this._client.auth.getSession();
      this._session.set(data.session ?? null);
    } catch {
      this._session.set(null);
    } finally {
      this._loading.set(false);
    }

    this._client.auth.onAuthStateChange((_event: AuthChangeEvent, session: Session | null) => {
      this._session.set(session);
    });
  }

  async signInWithPassword(email: string, password: string): Promise<OperationResult<AuthResponse['data']>> {
    if (!this._client) {
      return {
        ok: false,
        demoMode: true,
        error:
          'Supabase aún no está configurado. Agrega tu supabaseUrl y supabaseAnonKey en src/environments/environment.development.ts.',
      };
    }

    const { data, error } = await this._client.auth.signInWithPassword({ email, password });
    if (error) {
      return { ok: false, error: error.message };
    }
    this._session.set(data.session);
    return { ok: true, data };
  }

  async signUp(params: {
    email: string;
    password: string;
    firstName?: string;
    lastName?: string;
    roleLabel?: string;
    newsletterOptIn?: boolean;
  }): Promise<OperationResult<AuthResponse['data']>> {
    if (!this._client) {
      return {
        ok: false,
        demoMode: true,
        error:
          'Supabase aún no está configurado. Agrega tu supabaseUrl y supabaseAnonKey en src/environments/environment.development.ts.',
      };
    }

    const { data, error } = await this._client.auth.signUp({
      email: params.email,
      password: params.password,
      options: {
        data: {
          first_name: params.firstName ?? '',
          last_name: params.lastName ?? '',
          role_label: params.roleLabel ?? '',
          newsletter_opt_in: Boolean(params.newsletterOptIn),
        },
      },
    });
    if (error) {
      return { ok: false, error: error.message };
    }
    if (data.session) {
      this._session.set(data.session);
    }
    return { ok: true, data };
  }

  async signInWithOAuth(provider: Provider): Promise<OperationResult> {
    if (!this._client) {
      return {
        ok: false,
        demoMode: true,
        error: 'Configura Supabase en src/environments/environment.development.ts para habilitar OAuth.',
      };
    }

    const { error } = await this._client.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/my-account`,
      },
    });
    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true };
  }

  async resetPasswordForEmail(email: string): Promise<OperationResult> {
    if (!this._client) {
      return {
        ok: false,
        demoMode: true,
        error:
          'Supabase aún no está configurado. Agrega tu supabaseUrl y supabaseAnonKey en src/environments/environment.development.ts.',
      };
    }

    const { error } = await this._client.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/login`,
    });
    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true };
  }

  async updatePassword(newPassword: string): Promise<OperationResult> {
    if (!this._client) {
      return { ok: false, demoMode: true, error: 'Supabase no configurado.' };
    }
    const { error } = await this._client.auth.updateUser({ password: newPassword });
    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true };
  }

  async signOut(): Promise<OperationResult> {
    if (!this._client) {
      this._session.set(null);
      return { ok: true, demoMode: true };
    }
    const { error } = await this._client.auth.signOut();
    if (error) {
      return { ok: false, error: error.message };
    }
    this._session.set(null);
    return { ok: true };
  }

  async getCurrentProfile(): Promise<OperationResult<UserProfile | null>> {
    const currentUser = this.user();
    if (!this._client || !currentUser) {
      return { ok: false, demoMode: !this._client, data: null };
    }
    const { data, error } = await this._client
      .from('profiles')
      .select('*')
      .eq('id', currentUser.id)
      .maybeSingle();

    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true, data: data as UserProfile | null };
  }

  async updateCurrentProfile(patch: Partial<UserProfile>): Promise<OperationResult<UserProfile>> {
    const currentUser = this.user();
    if (!this._client || !currentUser) {
      return { ok: false, demoMode: !this._client, error: 'Debes iniciar sesión con Supabase configurado.' };
    }
    const { data, error } = await this._client
      .from('profiles')
      .upsert({
        id: currentUser.id,
        ...patch,
        updated_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true, data: data as UserProfile };
  }

  async submitContactMessage(payload: ContactSubmission): Promise<OperationResult> {
    if (!this._client) {
      return { ok: true, demoMode: true };
    }
    const { error } = await this._client.from('contact_messages').insert([
      {
        name: payload.name ?? null,
        email: payload.email,
        subject: payload.subject ?? null,
        message: payload.message ?? null,
        source_page: payload.source_page ?? window.location.pathname,
        metadata: payload.metadata ?? {},
      },
    ]);
    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true };
  }

  async subscribeNewsletter(email: string, sourcePage?: string): Promise<OperationResult> {
    if (!this._client) {
      return { ok: true, demoMode: true };
    }
    const { error } = await this._client
      .from('newsletter_subscribers')
      .upsert([{ email, source_page: sourcePage ?? window.location.pathname }], { onConflict: 'email' });
    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true };
  }
}
