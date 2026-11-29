import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-blog-masonry-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './blog-masonry.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogMasonryPage {}
