import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-elements-tabs-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './elements-tabs.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ElementsTabsPage {}
