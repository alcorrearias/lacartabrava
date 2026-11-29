import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header-style-5-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header-style-5.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderStyle5Page {}
