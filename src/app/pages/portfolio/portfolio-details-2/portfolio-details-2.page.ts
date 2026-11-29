import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-portfolio-details-2-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './portfolio-details-2.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PortfolioDetails2Page {}
