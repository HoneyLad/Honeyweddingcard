import { Component, input, output } from '@angular/core';
import { InviteLang, KANKOTRI_DATA } from '../../../../data/kankotri.data';
import { RoyalRevealDirective } from '../../royal-reveal.directive';

@Component({
  selector: 'app-royal-gallery',
  standalone: true,
  imports: [RoyalRevealDirective],
  templateUrl: './royal-gallery.component.html',
  styleUrl: './royal-gallery.component.scss',
})
export class RoyalGalleryComponent {
  readonly lang = input.required<InviteLang>();
  readonly openPhoto = output<number>();

  protected readonly frames = KANKOTRI_DATA.storyFrames;
}
