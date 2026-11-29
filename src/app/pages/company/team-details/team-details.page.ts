import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-team-details-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './team-details.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeamDetailsPage {}
