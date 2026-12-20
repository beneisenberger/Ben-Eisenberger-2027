import { Component } from '@angular/core';
import { bio, links, quote } from '../../data';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  readonly links = links;
  readonly bio = bio;
  readonly quote = quote;
}
