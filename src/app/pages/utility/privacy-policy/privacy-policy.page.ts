import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-privacy-policy-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './privacy-policy.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrivacyPolicyPage {}
