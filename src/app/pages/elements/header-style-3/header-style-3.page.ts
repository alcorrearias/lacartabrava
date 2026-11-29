import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header-style-3-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header-style-3.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderStyle3Page {}
