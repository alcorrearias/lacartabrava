import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-portfolio-masonry-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './portfolio-masonry.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PortfolioMasonryPage {}
