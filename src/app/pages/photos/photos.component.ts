import { Component, HostListener } from '@angular/core';
import { photos } from '../../data';

@Component({
  selector: 'app-photos',
  standalone: true,
  templateUrl: './photos.component.html',
  styleUrl: './photos.component.scss'
})
export class PhotosComponent {
  readonly photos = photos;
  lightboxPhoto: { src: string; alt: string } | null = null;

  @HostListener('document:keydown.escape')
  closeLightbox() {
    this.lightboxPhoto = null;
  }
}
