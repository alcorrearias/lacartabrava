import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about-2-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about-2.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About2Page {}
