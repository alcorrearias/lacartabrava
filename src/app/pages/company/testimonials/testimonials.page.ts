import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-testimonials-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './testimonials.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestimonialsPage {}
