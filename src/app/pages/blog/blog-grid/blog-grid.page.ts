import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-blog-grid-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './blog-grid.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogGridPage {}
