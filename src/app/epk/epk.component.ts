import { Component, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-epk',
  standalone: true,
  templateUrl: './epk.component.html',
  styleUrl: './epk.component.scss'
})
export class EpkComponent {
  constructor() {
    inject(Title).setTitle('Ben Eisenberger | EPK');
    inject(Meta).updateTag({ name: 'robots', content: 'noindex, nofollow' });
  }
}
