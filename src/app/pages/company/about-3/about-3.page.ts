import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about-3-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about-3.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About3Page {}
