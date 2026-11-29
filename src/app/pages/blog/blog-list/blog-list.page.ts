import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-blog-list-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './blog-list.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogListPage {}
