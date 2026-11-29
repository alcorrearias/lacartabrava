import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-elements-alerts-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './elements-alerts.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ElementsAlertsPage {}
