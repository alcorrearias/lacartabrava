import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-maintenance-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './maintenance.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MaintenancePage {}
