import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-portfolio-wide-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './portfolio-wide.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PortfolioWidePage {}
