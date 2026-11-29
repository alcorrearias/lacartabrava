import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-elements-counters-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './elements-counters.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ElementsCountersPage {}
