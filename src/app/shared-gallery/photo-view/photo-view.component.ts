import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { GalleryConfig } from '../gallery-config';
import { SharedPhoto } from '../photo.model';
import { GalleryService } from '../gallery.service';
import { AppComponent } from '../../app.component';

@Component({
  selector: 'app-shared-photo-view',
  standalone: true,
  imports: [],
  templateUrl: './photo-view.component.html',
  styleUrl: './photo-view.component.scss'
})
export class SharedPhotoViewComponent implements OnInit {
  @Input() config!: GalleryConfig;

  photo: SharedPhoto | null = null;

  constructor(
    private route: ActivatedRoute, 
    private location: Location, 
    private http: HttpClient,
    private galleryService: GalleryService
  ) {}

  ngOnInit() {
    if (!this.config) {
      console.error('GalleryConfig is required for SharedPhotoViewComponent');
      return;
    }

    this.route.paramMap.subscribe((params) => {
      if (!params.has('id')) {
        console.error("No photo with this id");
        return;
      }
      const id_str = params.get('id')!;

      if (this.galleryService.hasPhoto(id_str)) {
        this.photo = this.galleryService.getPhoto(id_str)!;
      } else {
        const detailUrl = AppComponent.serverURL + this.config.photoDetailUrl;
        this.http.get<any>(detailUrl, { params: { "id": id_str } }).subscribe({
          next: (data) => {
            if (data && data.photo) {
              const author = this.config.isChallenge ? data.photo.author : undefined;
              const metadata = this.config.isChallenge ? data.photo.metadata : undefined;
              const categories = this.config.isChallenge ? [data.photo.author] : data.photo.categories;

              const parsedPhoto = new SharedPhoto(
                id_str,
                data.photo.description,
                categories || [],
                this.config.imagePrefixUrl,
                author,
                metadata
              );
              this.photo = parsedPhoto;
              this.galleryService.setPhoto(id_str, parsedPhoto);
            }
          },
          error: (err) => {
            console.error('Error fetching photo details', err);
          }
        });
      }
    });
  }

  public canvas_draw() {
    try {
      const canvas = document.getElementById("canvas")! as HTMLCanvasElement;
      const ctx = canvas.getContext("2d")!;
      const image = document.getElementById("image")! as HTMLImageElement;

      image.crossOrigin = "anonymous";

      ctx.canvas.width = image.naturalWidth;
      ctx.canvas.height = image.naturalHeight;

      if (ctx.canvas.width === 0 || ctx.canvas.height === 0) return;
      ctx.drawImage(image, 0, 0);

      this.color_backgound();
    } catch (ex) {
      console.log(ex);
    }
  }

  async color_backgound() {
    const canvas = document.getElementById("canvas")! as HTMLCanvasElement;
    const ctx = canvas.getContext("2d")!;
    const image = document.getElementById("image")! as HTMLImageElement;

    image.crossOrigin = "anonymous";

    let rgb = { r: 0, g: 0, b: 0 };
    let data;
    let length;
    let i = 0, count = 0;
    let loaded = false;

    while (!loaded) {
      try {
        data = ctx.getImageData(0, 0, image.naturalWidth, image.naturalHeight);
        loaded = true;
      } catch(e) {
        loaded = false;
        /* security error if img on diff domain, wait and retry */
        await new Promise(r => setTimeout(r, 100));
      }
    }

    length = data!.data.length;

    while ((i += 4) < length) {
      ++count;
      rgb.r += data!.data[i];
      rgb.g += data!.data[i+1];
      rgb.b += data!.data[i+2];
    }

    rgb.r = ~~(rgb.r/count);
    rgb.g = ~~(rgb.g/count);
    rgb.b = ~~(rgb.b/count);

    const body = document.getElementById("body");
    if (body) {
      body.style.background = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
    }
  }

  goBack() {
    this.location.back();
  }
}
