import { Component } from '@angular/core';
import { WEDDING_DATA } from '../../data/wedding.data';
import { RoyalRevealDirective } from '../../pages/royal/royal-reveal.directive';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [RoyalRevealDirective],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss',
})
export class GalleryComponent {
  protected readonly gallery = WEDDING_DATA.gallery;
}
