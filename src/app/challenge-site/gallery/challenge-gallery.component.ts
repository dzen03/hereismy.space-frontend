import { Component } from '@angular/core';
import { SharedGalleryViewComponent } from '../../shared-gallery/gallery-view/gallery-view.component';
import { GalleryConfig } from '../../shared-gallery/gallery-config';

@Component({
  selector: 'app-challenge-gallery',
  standalone: true,
  imports: [SharedGalleryViewComponent],
  templateUrl: './challenge-gallery.component.html',
  styleUrl: './challenge-gallery.component.scss'
})
export class ChallengeGalleryComponent {
  public challengeConfig: GalleryConfig = {
    categoriesUrl: '/api/365/authors',
    photosUrl: '/api/365/photos',
    photoDetailUrl: '/api/365/photo',
    imagePrefixUrl: '/365photos/',
    routePrefix: '/365',
    isChallenge: true
  };
}
