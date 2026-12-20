import { Component, HostListener, inject } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { links } from './data';
import { icons } from './icons';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  private readonly router = inject(Router);

  readonly icons = icons;
  readonly year = new Date().getFullYear();
  readonly pages = [
    { label: 'About', path: '/about' },
    { label: 'Music', path: '/music' },
    { label: 'Photos', path: '/photos' },
    { label: 'Shows', path: '/shows' },
    { label: 'Contact', path: '/contact' }
  ];
  readonly socials = [
    { name: 'Instagram', key: 'instagram', url: links.instagram },
    { name: 'Facebook', key: 'facebook', url: links.facebook },
    { name: 'Bandcamp', key: 'bandcamp', url: links.bandcamp },
    { name: 'YouTube', key: 'youtube', url: links.youtube },
    { name: 'TikTok', key: 'tiktok', url: links.tiktok },
    { name: 'X', key: 'x', url: links.x }
  ];

  menuOpen = false;
  // The EPK page has its own standalone layout.
  showChrome = !location.pathname.startsWith('/epk');

  constructor() {
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => {
      this.showChrome = !this.router.url.startsWith('/epk');
      this.menuOpen = false;
    });
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    this.menuOpen = false;
  }
}
