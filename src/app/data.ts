// Edit this file to update the site content.

export const links = {
  spotify: 'https://open.spotify.com/artist/3KtcHSwAEQ3zYYDnxYaF7m',
  appleMusic: 'https://music.apple.com/us/artist/ben-eisenberger/1372615790',
  bandcamp: 'https://beneisenberger.bandcamp.com',
  instagram: 'https://instagram.com/beneisenberger',
  facebook: 'http://www.facebook.com/beneisenbergermusic',
  youtube: 'https://youtube.com/@beneisenberger',
  tiktok: 'https://tiktok.com/@beneisenberger',
  x: 'https://twitter.com/beneisenberger',
  linktree: 'https://linktr.ee/beneisenberger',
  email: 'ben.eisenberger@gmail.com'
};

export const bio = [
  'Ben Eisenberger is a guitarist, harpist and songwriter based out of Omaha, Nebraska.'
];

export const quote = {
  paragraphs: [
    'Omaha native Ben Eisenberger is a multi-instrumentalist-turned-folk songwriter, with lyrics that are pensive and delicate, with occasional flourishes that speak to a deep sense of compositional clarity. His quiet reflections on love, relationships and the relentless feeling of watching others’ lives unfold around you as you float in and out of them recall the existential grace and angst of artists of an older time.',
    'Eisenberger\'s voice moves from a high pitch to lower and warmer registers, but in any case, it always seems to come from the past. Even his compositions come directly from the Greenwich Village of the sixties.',
  ],
  source: 'TRISTE, on Soloists (2020)'
};

export interface Release {
  title: string;
  year?: string;
  cover: string;
  url: string;
  spotify?: string;
  appleMusic?: string;
  discogs?: string;
  tidal?: string;
  amazonMusic?: string;
  youtubeMusic?: string;
}

export const releases: Release[] = [
  { title: 'Ben Eisenberger Chamber Group', year: '2025', cover: 'assets/images/BECG_02.jpg', url: 'https://beneisenberger.bandcamp.com/album/ben-eisenberger-chamber-group', appleMusic: 'https://music.apple.com/us/album/ben-eisenberger-chamber-group/1812739274' },
  { title: 'Soloists', year: '2020', cover: 'assets/images/soloists.jpg', url: 'https://beneisenberger.bandcamp.com/album/soloists', appleMusic: 'https://music.apple.com/us/album/soloists/1532543678' },
  { title: 'Screaming Plastic (Screaming Plastic)', year: '2019', cover: 'assets/images/screaming-plastic.jpg', url: 'https://screamingplastic.bandcamp.com/album/screaming-plastic-2' },
  { title: 'Fast (Hussies)', year: '2019', cover: 'assets/images/fast.jpg', url: 'https://healthinspector.bandcamp.com/album/fast' },
  { title: 'Three Islands', year: '2018', cover: 'assets/images/three-islands.jpg', url: 'https://beneisenberger.bandcamp.com/album/three-islands', spotify: 'https://open.spotify.com/album/3JwKDzAId4pbz2wihicKzi', appleMusic: 'https://music.apple.com/us/album/three-islands/1392807955', discogs: 'https://www.discogs.com/Ben-Eisenberger-Three-Islands/release/12852472' },
  { title: 'FiFi NoNo (FiFi NoNo)', year: '2018', cover: 'assets/images/fifi-nono.jpg', url: 'https://healthinspector.bandcamp.com/album/fifi-nono' },
  { title: 'Nowhere (Hussies)', year: '2017', cover: 'assets/images/nowhere.jpg', url: 'https://hussies.bandcamp.com/album/nowhere' },
  { title: 'Songs for the Anxious (FiFi NoNo)', year: '2017', cover: 'assets/images/songs-for-the-anxious.jpg', url: 'https://healthinspector.bandcamp.com/album/songs-for-the-anxious' },
  { title: 'Live Improvisations II (Screaming Plastic)', year: '2017', cover: 'assets/images/live-improvisations-2.jpg', url: 'https://healthinspector.bandcamp.com/album/live-improvisations-2' },
  { title: 'Live Improvisations (Screaming Plastic)', year: '2017', cover: 'assets/images/live-improvisations.jpg', url: 'https://healthinspector.bandcamp.com/album/live-improvisations' },
  { title: 'Going (Hussies)', year: '2016', cover: 'assets/images/going.jpeg', url: 'https://healthinspector.bandcamp.com/album/going' }
];

export const photos: { src: string; alt: string }[] = [
  { src: 'assets/images/web/ben-3.jpg', alt: 'Ben Eisenberger' },
  { src: 'assets/images/web/ben-4.jpg', alt: 'Ben Eisenberger' },
  { src: 'assets/images/web/titleimage-4.jpg', alt: 'Ben Eisenberger live' },
  { src: 'assets/images/web/titleimage-2.jpg', alt: 'Ben Eisenberger live' },
  { src: 'assets/images/web/titleimage-3.jpg', alt: 'Ben Eisenberger live' },
  { src: 'assets/images/web/titleimage-6.jpg', alt: 'Ben Eisenberger live' }
];
