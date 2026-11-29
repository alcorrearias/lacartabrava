import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-blog-details-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './blog-details.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogDetailsPage {}
