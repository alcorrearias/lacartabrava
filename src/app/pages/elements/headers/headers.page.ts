import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-headers-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './headers.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeadersPage {}
