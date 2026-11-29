import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-team-2-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './team-2.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Team2Page {}
