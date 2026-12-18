// Edit this file to update the site content.

export const links = {
  spotify: 'https://open.spotify.com/artist/3KtcHSwAEQ3zYYDnxYaF7m',
  appleMusic: 'https://music.apple.com/us/artist/ben-eisenberger/1372615790',
  bandcamp: 'https://beneisenberger.bandcamp.com',
  instagram: 'https://instagram.com/beneisenberger',
  linktree: 'https://linktr.ee/beneisenberger',
  email: 'ben.eisenberger@gmail.com'
};

export const bio = [
  'Ben Eisenberger is a guitarist, harpist and songwriter based out of Omaha, Nebraska.',
  'Omaha native Ben Eisenberger is a multi-instrumentalist-turned-folk songwriter, with lyrics that are pensive and delicate, with occasional flourishes that speak to a deep sense of compositional clarity. His quiet reflections on love, relationships and the relentless feeling of watching others’ lives unfold around you as you float in and out of them recall the existential grace and angst of artists of an older time.'
];

export const quote = {
  text: 'Eisenberger\'s voice moves from a high pitch to lower and warmer registers, but in any case, it always seems to come from the past. Even his compositions come directly from the Greenwich Village of the sixties.',
  source: 'TRISTE, on Soloists (2020)'
};

export interface Release {
  title: string;
  year?: string;
  cover: string;
  url: string;
}

export const releases: Release[] = [
  { title: 'Ben Eisenberger Chamber Group', cover: 'assets/images/BECG_02.jpg', url: 'https://beneisenberger.bandcamp.com/album/ben-eisenberger-chamber-group' },
  { title: 'Soloists', year: '2020', cover: 'assets/images/soloists.jpg', url: 'https://beneisenberger.bandcamp.com/album/soloists' },
  { title: 'Screaming Plastic', year: '2019', cover: 'assets/images/screaming-plastic.jpg', url: 'https://screamingplastic.bandcamp.com/album/screaming-plastic-2' },
  { title: 'Three Islands', cover: 'assets/images/three-islands.jpg', url: 'https://beneisenberger.bandcamp.com/album/three-islands' },
  { title: 'Fifi Nono', cover: 'assets/images/fifi-nono.jpg', url: 'https://beneisenberger.bandcamp.com/albums/soloists' },
  { title: 'Nowhere (Hussies)', cover: 'assets/images/nowhere.jpg', url: 'https://hussies.bandcamp.com/album/nowhere' },
  { title: 'Songs for the Anxious', cover: 'assets/images/songs-for-the-anxious.jpg', url: 'https://beneisenberger.bandcamp.com/albums/soloists' },
  { title: 'Live Improvisations II', cover: 'assets/images/live-improvisations-2.jpg', url: 'https://beneisenberger.bandcamp.com/albums/soloists' },
  { title: 'Live Improvisations', cover: 'assets/images/live-improvisations.jpg', url: 'https://beneisenberger.bandcamp.com/albums/soloists' },
  { title: 'Going', cover: 'assets/images/going.jpeg', url: 'https://beneisenberger.bandcamp.com/albums/soloists' }
];

export const photos: { src: string; alt: string }[] = [
  { src: 'assets/images/web/ben-2.jpg', alt: 'Ben Eisenberger' },
  { src: 'assets/images/web/ben-3.jpg', alt: 'Ben Eisenberger' },
  { src: 'assets/images/web/ben-4.jpg', alt: 'Ben Eisenberger' },
  { src: 'assets/images/web/becg_02.jpg', alt: 'Ben Eisenberger Chamber Group' },
  { src: 'assets/images/web/titleimage-2.jpg', alt: 'Ben Eisenberger live' },
  { src: 'assets/images/web/titleimage-3.jpg', alt: 'Ben Eisenberger live' },
  { src: 'assets/images/web/titleimage-4.jpg', alt: 'Ben Eisenberger live' },
  { src: 'assets/images/web/titleimage-6.jpg', alt: 'Ben Eisenberger live' }
];
