import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-elements-forms-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './elements-forms.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ElementsFormsPage {}
