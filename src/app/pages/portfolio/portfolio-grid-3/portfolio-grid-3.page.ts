import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-portfolio-grid-3-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './portfolio-grid-3.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PortfolioGrid3Page {}
