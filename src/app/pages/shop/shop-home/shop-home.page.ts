import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-shop-home-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './shop-home.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShopHomePage {}
