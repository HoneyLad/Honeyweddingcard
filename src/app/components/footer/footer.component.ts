import { Component } from '@angular/core';
import { WEDDING_DATA } from '../../data/wedding.data';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  protected readonly couple = WEDDING_DATA.couple;
  protected readonly footer = WEDDING_DATA.footer;

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
