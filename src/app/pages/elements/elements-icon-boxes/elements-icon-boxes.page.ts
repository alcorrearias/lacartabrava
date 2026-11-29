import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-elements-icon-boxes-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './elements-icon-boxes.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ElementsIconBoxesPage {}
