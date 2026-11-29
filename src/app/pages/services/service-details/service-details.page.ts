import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-service-details-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './service-details.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServiceDetailsPage {}
