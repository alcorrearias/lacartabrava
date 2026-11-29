import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-portfolio-list-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './portfolio-list.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PortfolioListPage {}
