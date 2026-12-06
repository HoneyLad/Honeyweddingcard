import { Component } from '@angular/core';
import { WEDDING_DATA } from '../../data/wedding.data';
import { RoyalRevealDirective } from '../../pages/royal/royal-reveal.directive';

@Component({
  selector: 'app-venue',
  standalone: true,
  imports: [RoyalRevealDirective],
  templateUrl: './venue.component.html',
  styleUrl: './venue.component.scss',
})
export class VenueComponent {
  protected readonly venue = WEDDING_DATA.venue;
}
