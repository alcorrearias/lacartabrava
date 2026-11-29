import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-gallery-carousel-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './gallery-carousel.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryCarouselPage {}
