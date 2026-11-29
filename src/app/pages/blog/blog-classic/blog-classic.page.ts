import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-blog-classic-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './blog-classic.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogClassicPage {}
