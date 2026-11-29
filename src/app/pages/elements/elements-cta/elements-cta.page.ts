import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-elements-cta-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './elements-cta.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ElementsCtaPage {}
