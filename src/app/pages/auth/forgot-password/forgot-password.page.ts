import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SupabaseService } from '../../../core/supabase/supabase.service';

@Component({
  selector: 'app-forgot-password-page',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './forgot-password.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ForgotPasswordPage {
  protected readonly supabase = inject(SupabaseService);

  readonly email = signal('');
  readonly submitting = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly successMessage = signal<string | null>(null);

  async onSubmit(): Promise<void> {
    this.errorMessage.set(null);
    this.successMessage.set(null);

    const email = this.email().trim();
    if (!email) {
      this.errorMessage.set('Please enter your email.');
      return;
    }

    this.submitting.set(true);
    const res = await this.supabase.resetPasswordForEmail(email);
    this.submitting.set(false);

    if (!res.ok) {
      this.errorMessage.set(res.error ?? 'Could not send reset email.');
      return;
    }

    this.successMessage.set('Check your inbox for the password reset link.');
  }
}
