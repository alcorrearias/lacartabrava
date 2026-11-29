import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contact-2-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './contact-2.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact2Page {}
