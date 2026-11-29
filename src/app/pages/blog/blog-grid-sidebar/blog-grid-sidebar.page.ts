import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-blog-grid-sidebar-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './blog-grid-sidebar.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogGridSidebarPage {}
