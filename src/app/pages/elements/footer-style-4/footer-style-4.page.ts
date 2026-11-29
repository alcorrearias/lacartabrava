import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer-style-4-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer-style-4.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterStyle4Page {}
