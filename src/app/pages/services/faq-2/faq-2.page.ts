import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-faq-2-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './faq-2.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Faq2Page {}
