import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-order-received-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './order-received.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderReceivedPage {}
