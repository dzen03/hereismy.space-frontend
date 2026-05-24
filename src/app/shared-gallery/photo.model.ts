import { environment } from '../../environments/environment';

export class SharedPhoto {
  public id: string;
  public url: string;
  public srcset: string[];
  public description: string;
  public categories: string[];
  public author?: string;
  public metadata?: any;

  constructor(id: string, description: string, categories: string[], imagePrefix: string, author?: string, metadata?: any) {
    this.id = id;
    this.description = description;
    this.categories = categories;
    this.author = author;
    
    // Parse metadata if it's a string representation of a JSON array/object
    if (typeof metadata === 'string' && metadata.trim() !== '') {
      try {
        this.metadata = JSON.parse(metadata);
      } catch (e) {
        console.error('Failed to parse metadata JSON for photo ' + id, e);
        this.metadata = metadata;
      }
    } else {
      this.metadata = metadata;
    }

    const base = environment.API_URL;
    this.url = base + imagePrefix + id + ".jpg";
    this.srcset = [
      base + imagePrefix + id + ".sm.webp 500w",
      base + imagePrefix + id + ".md.webp 1000w",
      base + imagePrefix + id + ".lg.webp 2000w",
    ];
  }
}
