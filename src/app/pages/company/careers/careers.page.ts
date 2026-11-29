import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-careers-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './careers.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CareersPage {}
