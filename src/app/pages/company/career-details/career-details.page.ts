import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-career-details-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './career-details.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CareerDetailsPage {}
