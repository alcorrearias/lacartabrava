import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-elements-buttons-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './elements-buttons.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ElementsButtonsPage {}
