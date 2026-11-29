import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-shop-list-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './shop-list.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShopListPage {}
