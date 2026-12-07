import { Component, input, output } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../../data/raj-kankotri.data';
import { RoyalRevealDirective } from '../../../royal/royal-reveal.directive';

@Component({
  selector: 'app-raj-gallery',
  standalone: true,
  imports: [RoyalRevealDirective],
  templateUrl: './raj-gallery.component.html',
  styleUrl: './raj-gallery.component.scss',
})
export class RajGalleryComponent {
  readonly lang = input.required<InviteLang>();
  readonly openPhoto = output<number>();

  protected readonly frames = RAJ_KANKOTRI_DATA.storyFrames;
}
