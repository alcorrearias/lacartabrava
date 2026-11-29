import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-elements-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './elements.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ElementsPage {}
