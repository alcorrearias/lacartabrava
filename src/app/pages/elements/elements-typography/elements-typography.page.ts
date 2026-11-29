import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-elements-typography-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './elements-typography.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ElementsTypographyPage {}
