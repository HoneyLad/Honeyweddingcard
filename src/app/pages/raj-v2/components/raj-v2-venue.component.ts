import { Component, Input } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../data/raj-kankotri.data';
import { RajRevealDirective } from '../../raj-shared/raj-reveal.directive';

@Component({
  selector: 'app-raj-v2-venue',
  standalone: true,
  imports: [RajRevealDirective],
  templateUrl: './raj-v2-venue.component.html',
  styleUrl: './raj-v2-venue.component.scss',
})
export class RajV2VenueComponent {
  @Input({ required: true }) lang: InviteLang = 'gu';
  @Input({ required: true }) onDownloadIcs!: () => void;

  protected readonly data = RAJ_KANKOTRI_DATA;
}
