import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-clients-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './clients.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClientsPage {}
