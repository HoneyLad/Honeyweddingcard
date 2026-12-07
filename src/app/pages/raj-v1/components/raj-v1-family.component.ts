import { Component, input, output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../data/raj-kankotri.data';
import {
  RAJ_ENGAGEMENT_PHOTOS,
  downloadRajCalendarIcs,
} from '../../raj-shared/raj-invite.utils';
import { RajRevealDirective } from '../../raj-shared/raj-reveal.directive';

@Component({
  selector: 'app-raj-v1-family',
  standalone: true,
  imports: [RouterLink, RajRevealDirective],
  templateUrl: './raj-v1-family.component.html',
  styleUrl: './raj-v1-family.component.scss',
})
export class RajV1FamilyComponent {
  readonly lang = input.required<InviteLang>();
  readonly openPhoto = output<number>();

  protected readonly data = RAJ_KANKOTRI_DATA;
  protected readonly photos = RAJ_ENGAGEMENT_PHOTOS;
  protected readonly mobileExpanded = signal(false);

  protected toggleMobileRoster(): void {
    this.mobileExpanded.update((open) => !open);
  }

  protected saveDate(): void {
    downloadRajCalendarIcs();
  }
}
