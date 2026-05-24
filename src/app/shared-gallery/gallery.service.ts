import { Injectable } from '@angular/core';
import { SharedPhoto } from './photo.model';

@Injectable({
  providedIn: 'root'
})
export class GalleryService {
  private photosMap = new Map<string, SharedPhoto>();

  public setPhoto(id: string, photo: SharedPhoto) {
    this.photosMap.set(id, photo);
  }

  public getPhoto(id: string): SharedPhoto | undefined {
    return this.photosMap.get(id);
  }

  public hasPhoto(id: string): boolean {
    return this.photosMap.has(id);
  }
}
