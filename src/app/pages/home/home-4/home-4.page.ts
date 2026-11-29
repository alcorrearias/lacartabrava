import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home-4-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home-4.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home4Page {}
