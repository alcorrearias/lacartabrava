import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-blog-grid-left-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './blog-grid-left.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogGridLeftPage {}
