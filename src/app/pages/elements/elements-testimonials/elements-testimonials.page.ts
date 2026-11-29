import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-elements-testimonials-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './elements-testimonials.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ElementsTestimonialsPage {}
