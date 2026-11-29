import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-blog-details-full-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './blog-details-full.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogDetailsFullPage {}
