import { Component } from '@angular/core';
import { WEDDING_DATA } from '../../data/wedding.data';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  protected readonly couple = WEDDING_DATA.couple;
  protected readonly navItems = WEDDING_DATA.navItems;

  scrollToTop(event: Event): void {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
