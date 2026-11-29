import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart-empty-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './cart-empty.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartEmptyPage {}
