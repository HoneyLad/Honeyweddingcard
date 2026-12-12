import { Component, Input } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA, RajCeremony } from '../../../data/raj-kankotri.data';
import { RajRevealDirective } from '../../raj-shared/raj-reveal.directive';

@Component({
  selector: 'app-raj-v2-scrolls',
  standalone: true,
  imports: [RajRevealDirective],
  templateUrl: './raj-v2-scrolls.component.html',
  styleUrl: './raj-v2-scrolls.component.scss',
})
export class RajV2ScrollsComponent {
  @Input({ required: true }) lang: InviteLang = 'gu';

  protected readonly ceremonies: readonly RajCeremony[] = RAJ_KANKOTRI_DATA.ceremonies;

  protected shortDate(ceremony: RajCeremony): string {
    return this.lang === 'gu'
      ? ceremony.dateGu.replace(/^[^,]+,\s*તા\.\s*/, '')
      : ceremony.dateEn.replace(/^[^,]+,\s*/, '');
  }
}
