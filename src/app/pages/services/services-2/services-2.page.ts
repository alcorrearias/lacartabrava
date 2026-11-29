import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-services-2-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './services-2.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Services2Page {}
