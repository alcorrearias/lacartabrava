import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { SupabaseService } from '../../../core/supabase/supabase.service';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './register.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterPage {
  protected readonly supabase = inject(SupabaseService);
  private readonly router = inject(Router);

  readonly firstName = signal('');
  readonly lastName = signal('');
  readonly email = signal('');
  readonly password = signal('');
  readonly roleLabel = signal('Founder or owner');
  readonly acceptedTerms = signal(false);
  readonly newsletterOptIn = signal(true);

  readonly submitting = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly successMessage = signal<string | null>(null);

  async onSubmit(): Promise<void> {
    this.errorMessage.set(null);
    this.successMessage.set(null);

    if (!this.firstName().trim() || !this.lastName().trim() || !this.email().trim()) {
      this.errorMessage.set('Please complete your name and email.');
      return;
    }
    if (this.password().length < 8) {
      this.errorMessage.set('Password must be at least 8 characters long.');
      return;
    }
    if (!this.acceptedTerms()) {
      this.errorMessage.set('Please accept the terms and privacy policy.');
      return;
    }

    this.submitting.set(true);
    const res = await this.supabase.signUp({
      email: this.email().trim(),
      password: this.password(),
      firstName: this.firstName().trim(),
      lastName: this.lastName().trim(),
      roleLabel: this.roleLabel(),
      newsletterOptIn: this.newsletterOptIn(),
    });
    this.submitting.set(false);

    if (!res.ok) {
      this.errorMessage.set(res.error ?? 'Could not create your account.');
      return;
    }

    if (res.data?.session) {
      this.successMessage.set('Account created! Redirecting to your account...');
      await this.router.navigateByUrl('/my-account');
    } else {
      this.successMessage.set('Account created! Check your email inbox to confirm your address.');
    }
  }
}
