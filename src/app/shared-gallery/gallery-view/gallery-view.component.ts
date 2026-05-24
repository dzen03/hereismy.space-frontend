import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { NgxMasonryModule, NgxMasonryOptions } from 'ngx-masonry';
import { GalleryConfig } from '../gallery-config';
import { SharedPhoto } from '../photo.model';
import { GalleryService } from '../gallery.service';
import { AppComponent } from '../../app.component';

@Component({
  selector: 'app-shared-gallery-view',
  standalone: true,
  imports: [RouterLink, NgxMasonryModule],
  templateUrl: './gallery-view.component.html',
  styleUrl: './gallery-view.component.scss'
})
export class SharedGalleryViewComponent implements OnInit {
  @Input() config!: GalleryConfig;

  categories: string[] = [];
  public photoList: SharedPhoto[] = [];
  need_update: boolean = false;

  public myOptions: NgxMasonryOptions = {
    percentPosition: true,
  };

  imgLoaded() {
    this.need_update = !this.need_update;
  }

  private update_photos(category: string | null) {
    const photosUrl = AppComponent.serverURL + this.config.photosUrl;
    this.http.get<any>(photosUrl, { 
      params: { "category": (category == null ? '' : category) } 
    }).subscribe({
      next: (data) => {
        this.photoList = [];
        if (data && data.photos) {
          for (let photo of data.photos) {
            const author = this.config.isChallenge ? photo.author : undefined;
            const metadata = this.config.isChallenge ? photo.metadata : undefined;
            const categories = this.config.isChallenge ? [photo.author] : photo.categories;

            const tmp = new SharedPhoto(
              photo.id,
              photo.description,
              categories || [],
              this.config.imagePrefixUrl,
              author,
              metadata
            );
            this.photoList.push(tmp);
            this.galleryService.setPhoto(photo.id, tmp);
          }
        }
      },
      error: (err) => {
        console.error('Error fetching photos', err);
      }
    });
  }

  constructor(
    private route: ActivatedRoute, 
    private http: HttpClient,
    private galleryService: GalleryService
  ) {}

  ngOnInit() {
    if (!this.config) {
      console.error('GalleryConfig is required for SharedGalleryViewComponent');
      return;
    }

    this.route.paramMap.subscribe((params) => {
      this.update_photos(params.get('name'));
    });

    const categoriesUrl = AppComponent.serverURL + this.config.categoriesUrl;
    this.http.get<any>(categoriesUrl).subscribe({
      next: (data) => {
        if (data) {
          const list = this.config.isChallenge ? data.authors : data.categories;
          if (list) {
            this.categories = list.sort();
          }
        }
      },
      error: (err) => {
        console.error('Error fetching categories/authors', err);
      }
    });
  }
}
