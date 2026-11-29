import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home-2-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home-2.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home2Page {}
