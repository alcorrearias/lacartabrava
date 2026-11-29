import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-elements-team-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './elements-team.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ElementsTeamPage {}
