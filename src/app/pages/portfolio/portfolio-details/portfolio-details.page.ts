import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-portfolio-details-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './portfolio-details.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PortfolioDetailsPage {}
