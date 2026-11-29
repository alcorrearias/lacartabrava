import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-account-login-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './account-login.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccountLoginPage {}
