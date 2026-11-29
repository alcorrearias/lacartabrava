import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found-2-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './not-found-2.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFound2Page {}
