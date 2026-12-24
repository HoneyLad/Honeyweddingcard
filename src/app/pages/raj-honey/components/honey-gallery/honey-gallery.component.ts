import { Component, input, output } from '@angular/core';
import { InviteLang } from '../../../../data/raj-kankotri.data';
import { RAJ_ENGAGEMENT_PHOTOS } from '../../../raj-shared/raj-invite.utils';
import { HoneyRevealDirective } from '../../raj-honey.directives';

@Component({
  selector: 'app-honey-gallery',
  standalone: true,
  imports: [HoneyRevealDirective],
  templateUrl: './honey-gallery.component.html',
  styleUrl: './honey-gallery.component.scss',
})
export class HoneyGalleryComponent {
  readonly lang = input.required<InviteLang>();
  readonly openPhoto = output<number>();

  protected readonly photos = RAJ_ENGAGEMENT_PHOTOS;
}
