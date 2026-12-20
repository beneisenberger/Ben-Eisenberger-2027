import { Component } from '@angular/core';
import { links } from '../../data';
import { dataSource } from '../../shows';

@Component({
  selector: 'app-shows',
  standalone: true,
  templateUrl: './shows.component.html',
  styleUrl: './shows.component.scss'
})
export class ShowsComponent {
  readonly links = links;
  readonly upcoming = dataSource.filter(s => s.year === 'upcoming' && !/TBA/i.test(s.text));
}
