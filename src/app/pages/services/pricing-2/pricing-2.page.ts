import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-pricing-2-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './pricing-2.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Pricing2Page {}
