import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-gallery-masonry-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './gallery-masonry.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryMasonryPage {}
