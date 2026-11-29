import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-wishlist-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './wishlist.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WishlistPage {}
