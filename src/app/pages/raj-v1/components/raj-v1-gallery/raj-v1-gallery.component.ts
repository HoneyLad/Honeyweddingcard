import { Component, input, output } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../../data/raj-kankotri.data';
import { RAJ_ENGAGEMENT_PHOTOS } from '../../../raj-shared/raj-invite.utils';
import { RajRevealDirective } from '../../../raj-shared/raj-reveal.directive';

@Component({
  selector: 'app-raj-v1-gallery',
  standalone: true,
  imports: [RajRevealDirective],
  templateUrl: './raj-v1-gallery.component.html',
  styleUrl: './raj-v1-gallery.component.scss',
})
export class RajV1GalleryComponent {
  readonly lang = input.required<InviteLang>();
  readonly openPhoto = output<number>();

  protected readonly photos = RAJ_ENGAGEMENT_PHOTOS;
  protected readonly frames = RAJ_KANKOTRI_DATA.storyFrames;
}
