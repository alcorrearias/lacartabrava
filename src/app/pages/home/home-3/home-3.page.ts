import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home-3-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home-3.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home3Page {}
