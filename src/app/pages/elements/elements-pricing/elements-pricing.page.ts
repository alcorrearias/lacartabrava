import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-elements-pricing-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './elements-pricing.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ElementsPricingPage {}
