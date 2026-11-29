import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-services-3-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './services-3.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Services3Page {}
