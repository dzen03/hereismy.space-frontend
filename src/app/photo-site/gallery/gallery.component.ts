import { Component } from '@angular/core';
import { SharedGalleryViewComponent } from '../../shared-gallery/gallery-view/gallery-view.component';
import { GalleryConfig } from '../../shared-gallery/gallery-config';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [SharedGalleryViewComponent],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss'
})
export class GalleryComponent {
  public portfolioConfig: GalleryConfig = {
    categoriesUrl: '/api/categories',
    photosUrl: '/api/photos',
    photoDetailUrl: '/api/photo',
    imagePrefixUrl: '/photos/',
    routePrefix: '/photos',
    isChallenge: false
  };
}
