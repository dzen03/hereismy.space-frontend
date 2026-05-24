import { Component } from '@angular/core';
import { SharedPhotoViewComponent } from '../../shared-gallery/photo-view/photo-view.component';
import { GalleryConfig } from '../../shared-gallery/gallery-config';

@Component({
  selector: 'app-photo',
  standalone: true,
  imports: [SharedPhotoViewComponent],
  templateUrl: './photo.component.html',
  styleUrl: './photo.component.scss'
})
export class PhotoComponent {
  public portfolioConfig: GalleryConfig = {
    categoriesUrl: '/api/categories',
    photosUrl: '/api/photos',
    photoDetailUrl: '/api/photo',
    imagePrefixUrl: '/photos/',
    routePrefix: '/photos',
    isChallenge: false
  };
}
