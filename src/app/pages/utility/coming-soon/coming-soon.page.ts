import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-coming-soon-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './coming-soon.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ComingSoonPage {}
