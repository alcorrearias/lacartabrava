import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-search-results-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './search-results.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchResultsPage {}
