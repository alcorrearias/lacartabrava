import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-shop-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './shop.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShopPage {}
