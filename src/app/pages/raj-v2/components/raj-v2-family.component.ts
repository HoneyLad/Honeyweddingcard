import { Component, input, output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../data/raj-kankotri.data';
import {
  RAJ_ENGAGEMENT_PHOTOS,
  downloadRajCalendarIcs,
} from '../../raj-shared/raj-invite.utils';
import { RajRevealDirective } from '../../raj-shared/raj-reveal.directive';

type FamilyTab = 'mistri' | 'mosal' | 'darshan';

@Component({
  selector: 'app-raj-v2-family',
  standalone: true,
  imports: [RouterLink, RajRevealDirective],
  templateUrl: './raj-v2-family.component.html',
  styleUrl: './raj-v2-family.component.scss',
})
export class RajV2FamilyComponent {
  readonly lang = input.required<InviteLang>();
  readonly openPhoto = output<number>();

  protected readonly data = RAJ_KANKOTRI_DATA;
  protected readonly photos = RAJ_ENGAGEMENT_PHOTOS;
  protected readonly activeTab = signal<FamilyTab>('mistri');

  protected setTab(tab: FamilyTab): void {
    this.activeTab.set(tab);
  }

  protected saveDate(): void {
    downloadRajCalendarIcs();
  }
}
