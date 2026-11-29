import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-variable-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './product-variable.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductVariablePage {}
