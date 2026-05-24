import { inject } from '@angular/core';
import { Router, Routes } from '@angular/router';

import { GalleryComponent } from './photo-site/gallery/gallery.component';
import { PhotoComponent } from './photo-site/photo/photo.component';
import { HomeComponent } from './photo-site/about/home.component';
import { PhotoSiteComponent } from './photo-site/photo-site.component';
import { AdminComponent } from './photo-site/admin/admin.component';

import { IndexComponent } from './index/index.component';

import { ProgrammingSiteComponent } from './programming-site/programming-site.component';

// Challenge components
import { ChallengeSiteComponent } from './challenge-site/challenge-site.component';
import { ChallengeGalleryComponent } from './challenge-site/gallery/challenge-gallery.component';
import { ChallengePhotoComponent } from './challenge-site/photo/challenge-photo.component';

export const subdomainGuard = () => {
  const router = inject(Router);
  const hostname = window.location.hostname;
  if (hostname.startsWith('365.')) {
    router.navigate(['/365/gallery'], { replaceUrl: true });
  } else {
    router.navigate(['/photos/gallery'], { replaceUrl: true });
  }
  return false;
};

export const routes: Routes = [
  {
    path: '365',
    component: ChallengeSiteComponent,
    children: [
      {
        path: 'gallery',
        title: '365 Gallery',
        component: ChallengeGalleryComponent,
      },
      {
        path: 'gallery/:name',
        title: '365 Gallery',
        component: ChallengeGalleryComponent,
      },
      {
        path: 'photo/:id',
        title: '365 Photo',
        component: ChallengePhotoComponent,
      },
    ]
  },
  {
    path: 'photos',
    component: PhotoSiteComponent,
    children: [
      {
        path: 'gallery',
        title: 'Gallery',
        component: GalleryComponent,
      },
      {
        path: 'gallery/:name',
        title: 'Gallery',
        component: GalleryComponent,
      },
      {
        path: 'photo/:id',
        title: 'Photo',
        component: PhotoComponent,
      },
      {
        path: 'about',
        title: 'About me',
        component: HomeComponent,
      },
      {
        path: 'admin',
        title: 'Admin',
        component: AdminComponent,
      },
    ]
  },
  // {
  //   path: 'programming',
  //   component: ProgrammingSiteComponent,
  // },
  // { 
  //   path: '',
  //   component: IndexComponent
  // },
  {
    path: '',
    pathMatch: 'full',
    canActivate: [subdomainGuard],
    children: []
  }
];
