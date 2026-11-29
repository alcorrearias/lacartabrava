import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { SupabaseService } from '../../../core/supabase/supabase.service';

@Component({
  selector: 'app-my-account-page',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './my-account.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MyAccountPage {
  protected readonly supabase = inject(SupabaseService);
  private readonly router = inject(Router);

  readonly displayName = computed(() => {
    const user = this.supabase.user();
    if (!user) return 'Sophie Bennett';
    const meta = user.user_metadata as Record<string, string | undefined> | undefined;
    const full = `${meta?.['first_name'] ?? ''} ${meta?.['last_name'] ?? ''}`.trim();
    return full || user.email || 'Member';
  });

  readonly userEmail = computed(() => this.supabase.user()?.email ?? 'sophie@example.com');

  readonly firstName = signal('');
  readonly lastName = signal('');
  readonly newPassword = signal('');
  readonly confirmPassword = signal('');
  readonly saving = signal(false);
  readonly message = signal<string | null>(null);
  readonly error = signal<string | null>(null);

  constructor() {
    const meta = this.supabase.user()?.user_metadata as Record<string, string | undefined> | undefined;
    this.firstName.set(meta?.['first_name'] ?? 'Sophie');
    this.lastName.set(meta?.['last_name'] ?? 'Bennett');
  }

  async onSaveDetails(): Promise<void> {
    this.message.set(null);
    this.error.set(null);

    if (this.newPassword() && this.newPassword() !== this.confirmPassword()) {
      this.error.set('Passwords do not match.');
      return;
    }

    if (!this.supabase.isConfigured()) {
      this.message.set('Demo mode: configure Supabase credentials to persist changes.');
      return;
    }

    this.saving.set(true);
    const profRes = await this.supabase.updateCurrentProfile({
      first_name: this.firstName().trim(),
      last_name: this.lastName().trim(),
    });
    if (!profRes.ok) {
      this.saving.set(false);
      this.error.set(profRes.error ?? 'Could not save profile details.');
      return;
    }

    if (this.newPassword()) {
      const passRes = await this.supabase.updatePassword(this.newPassword());
      if (!passRes.ok) {
        this.saving.set(false);
        this.error.set(passRes.error ?? 'Profile saved, but password update failed.');
        return;
      }
      this.newPassword.set('');
      this.confirmPassword.set('');
    }

    this.saving.set(false);
    this.message.set('Account details saved to Supabase.');
  }

  async onSignOut(): Promise<void> {
    await this.supabase.signOut();
    await this.router.navigateByUrl('/login');
  }
}
