import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-shop-full-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './shop-full.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShopFullPage {}
