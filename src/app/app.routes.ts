import { Routes } from '@angular/router';
import { AboutComponent } from './pages/about/about.component';
import { ContactComponent } from './pages/contact/contact.component';
import { EpkComponent } from './epk/epk.component';
import { MusicComponent } from './pages/music/music.component';
import { PhotosComponent } from './pages/photos/photos.component';
import { ShowsComponent } from './pages/shows/shows.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'about' },
  { path: 'about', component: AboutComponent },
  { path: 'music', component: MusicComponent },
  { path: 'photos', component: PhotosComponent },
  { path: 'shows', component: ShowsComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'epk', component: EpkComponent },
  { path: '**', redirectTo: 'about' }
];
