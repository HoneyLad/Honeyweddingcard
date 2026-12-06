import { Component } from '@angular/core';
import { WEDDING_DATA } from '../../data/wedding.data';

@Component({
  selector: 'app-gallery',
  standalone: true,
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss',
})
export class GalleryComponent {
  protected readonly gallery = WEDDING_DATA.gallery;
}
