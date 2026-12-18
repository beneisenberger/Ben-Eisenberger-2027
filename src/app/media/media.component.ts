import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-media',
  standalone: false,
  templateUrl: './media.component.html',
  styleUrls: ['./media.component.scss']
})
export class MediaComponent implements OnInit {

  currentIndex = 0;

  imageObject: Array<{ image: string; thumbImage: string; title: string; url: string }> = [
    {
      image: 'assets/images/BECG_02.jpg',
      thumbImage: 'assets/images/BECG_02.jpg',
      title: 'Ben Eisenberger Chamber Group',
      url: 'https://beneisenberger.bandcamp.com/album/ben-eisenberger-chamber-group'
    },
    {
      image: 'assets/images/soloists.jpg',
      thumbImage: 'assets/images/soloists.jpg',
      title: 'Soloists',
      url: 'https://beneisenberger.bandcamp.com/album/soloists'
    },
    {
      image: 'assets/images/screaming-plastic.jpg',
      thumbImage: 'assets/images/screaming-plastic.jpg',
      title: 'Screaming Plastic',
      url: 'https://screamingplastic.bandcamp.com/album/screaming-plastic-2'
    },
    {
      image: 'assets/images/three-islands.jpg',
      thumbImage: 'assets/images/three-islands.jpg',
      title: 'Three Islands',
      url: 'https://beneisenberger.bandcamp.com/album/three-islands'
    },
    {
      image: 'assets/images/fifi-nono.jpg',
      thumbImage: 'assets/images/fifi-nono.jpg',
      title: 'Fifi Nono',
      url: 'https://beneisenberger.bandcamp.com/albums/soloists'
    },
    {
      image: 'assets/images/nowhere.jpg',
      thumbImage: 'assets/images/nowhere.jpg',
      title: 'Nowhere',
      url: 'https://hussies.bandcamp.com/album/nowhere'
    },
    {
      image: 'assets/images/songs-for-the-anxious.jpg',
      thumbImage: 'assets/images/songs-for-the-anxious.jpg',
      title: 'Songs for the Anxious',
      url: 'https://beneisenberger.bandcamp.com/albums/soloists'
    },
    {
      image: 'assets/images/live-improvisations-2.jpg',
      thumbImage: 'assets/images/live-improvisations-2.jpg',
      title: 'Live Improvisations 2',
      url: 'https://beneisenberger.bandcamp.com/albums/soloists'
    },
    {
      image: 'assets/images/live-improvisations.jpg',
      thumbImage: 'assets/images/live-improvisations.jpg',
      title: 'Live Improvisations',
      url: 'https://beneisenberger.bandcamp.com/albums/soloists'
    },
    {
      image: 'assets/images/going.jpeg',
      thumbImage: 'assets/images/going.jpeg',
      title: 'Going',
      url: 'https://beneisenberger.bandcamp.com/albums/soloists'
    }
  ];

  ngOnInit(): void {
  }

  get currentImage() {
    return this.imageObject[this.currentIndex];
  }

  nextImage(): void {
    this.currentIndex = (this.currentIndex + 1) % this.imageObject.length;
  }

  previousImage(): void {
    this.currentIndex = (this.currentIndex - 1 + this.imageObject.length) % this.imageObject.length;
  }

  selectImage(index: number): void {
    this.currentIndex = index;
  }

  onImageClick(index: number): void {
    window.open(this.imageObject[index].url, '_blank', 'noopener,noreferrer');
  }
}
