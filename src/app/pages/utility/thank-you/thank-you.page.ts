import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-thank-you-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './thank-you.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ThankYouPage {}
