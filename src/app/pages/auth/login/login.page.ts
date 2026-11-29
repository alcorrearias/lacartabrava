import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SupabaseService } from '../../../core/supabase/supabase.service';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './login.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPage {
  protected readonly supabase = inject(SupabaseService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly email = signal('');
  readonly password = signal('');
  readonly rememberMe = signal(true);
  readonly submitting = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly successMessage = signal<string | null>(null);

  async onSubmit(): Promise<void> {
    this.errorMessage.set(null);
    this.successMessage.set(null);

    const email = this.email().trim();
    const password = this.password();
    if (!email || !password) {
      this.errorMessage.set('Please enter your email and password.');
      return;
    }

    this.submitting.set(true);
    const res = await this.supabase.signInWithPassword(email, password);
    this.submitting.set(false);

    if (!res.ok) {
      this.errorMessage.set(res.error ?? 'Unable to sign in.');
      return;
    }

    this.successMessage.set('Signed in successfully. Redirecting...');
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || '/my-account';
    await this.router.navigateByUrl(returnUrl);
  }

  async onOAuth(provider: 'google' | 'apple'): Promise<void> {
    this.errorMessage.set(null);
    const res = await this.supabase.signInWithOAuth(provider);
    if (!res.ok) {
      this.errorMessage.set(res.error ?? `Unable to sign in with ${provider}.`);
    }
  }
}
