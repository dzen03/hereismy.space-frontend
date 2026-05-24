import { Component } from '@angular/core';
import { SharedPhotoViewComponent } from '../../shared-gallery/photo-view/photo-view.component';
import { GalleryConfig } from '../../shared-gallery/gallery-config';

@Component({
  selector: 'app-challenge-photo',
  standalone: true,
  imports: [SharedPhotoViewComponent],
  templateUrl: './challenge-photo.component.html',
  styleUrl: './challenge-photo.component.scss'
})
export class ChallengePhotoComponent {
  public challengeConfig: GalleryConfig = {
    categoriesUrl: '/api/365/authors',
    photosUrl: '/api/365/photos',
    photoDetailUrl: '/api/365/photo',
    imagePrefixUrl: '/365photos/',
    routePrefix: '/365',
    isChallenge: true
  };
}
