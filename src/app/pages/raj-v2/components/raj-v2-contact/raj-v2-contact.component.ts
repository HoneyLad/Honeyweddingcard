import { Component, input, output } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../../data/raj-kankotri.data';
import { RajRevealDirective } from '../../../raj-shared/raj-reveal.directive';
import { RajV2OrnamentsComponent } from '../raj-v2-ornaments/raj-v2-ornaments.component';

@Component({
  selector: 'app-raj-v2-contact',
  standalone: true,
  imports: [RajRevealDirective, RajV2OrnamentsComponent],
  templateUrl: './raj-v2-contact.component.html',
  styleUrl: './raj-v2-contact.component.scss',
})
export class RajV2ContactComponent {
  readonly lang = input.required<InviteLang>();
  readonly openAlbum = output<void>();
  readonly openSaveDate = output<void>();

  protected readonly venue = RAJ_KANKOTRI_DATA.venue;
  protected readonly couple = RAJ_KANKOTRI_DATA.couple;
}
