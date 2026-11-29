import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-gallery-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './gallery.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryPage {}
