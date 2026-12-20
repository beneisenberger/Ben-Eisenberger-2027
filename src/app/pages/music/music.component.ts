import { Component } from '@angular/core';
import { links, Release, releases } from '../../data';
import { icons } from '../../icons';

const featured = ['Ben Eisenberger Chamber Group', 'Soloists', 'Three Islands'];

@Component({
  selector: 'app-music',
  standalone: true,
  templateUrl: './music.component.html',
  styleUrl: './music.component.scss'
})
export class MusicComponent {
  readonly links = links;
  readonly icons = icons;
  readonly releases = releases.filter(r => featured.includes(r.title));
  readonly otherReleases = releases.filter(r => !featured.includes(r.title));

  // Falls back to a platform search for any release link that isn't set explicitly.
  platformLinks(r: Release) {
    const q = encodeURIComponent(r.title + ' Ben Eisenberger');
    return [
      { name: 'Spotify', key: 'spotify', url: r.spotify ?? `https://open.spotify.com/search/${q}` },
      { name: 'Apple Music', key: 'appleMusic', url: r.appleMusic ?? `https://music.apple.com/us/search?term=${q}` },
      { name: 'TIDAL', key: 'tidal', url: r.tidal ?? `https://tidal.com/search?q=${q}` },
      { name: 'Amazon Music', key: 'amazonMusic', url: r.amazonMusic ?? `https://music.amazon.com/search/${q}` },
      { name: 'YouTube Music', key: 'youtubeMusic', url: r.youtubeMusic ?? `https://music.youtube.com/search?q=${q}` },
      { name: 'Bandcamp', key: 'bandcamp', url: r.url },
      { name: 'Discogs', key: 'discogs', url: r.discogs ?? `https://www.discogs.com/search/?q=${q}&type=release` }
    ];
  }
}
