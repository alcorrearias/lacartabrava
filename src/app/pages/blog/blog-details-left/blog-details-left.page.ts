import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-blog-details-left-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './blog-details-left.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogDetailsLeftPage {}
