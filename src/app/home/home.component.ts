import { Component } from '@angular/core';
import { bio, links, photos, quote, releases } from '../data';
import { dataSource } from '../shows';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  readonly links = links;
  readonly bio = bio;
  readonly quote = quote;
  readonly releases = releases;
  readonly photos = photos;
  readonly year = new Date().getFullYear();

  readonly upcoming = dataSource.filter(s => s.year === 'upcoming' && !/TBA/i.test(s.text));

  readonly pastByYear = Object.entries(
    dataSource
      .filter(s => s.year !== 'upcoming')
      .reduce<Record<string, string[]>>((acc, s) => {
        (acc[s.year] ??= []).push(s.text);
        return acc;
      }, {})
  ).sort(([a], [b]) => Number(b) - Number(a));
}
