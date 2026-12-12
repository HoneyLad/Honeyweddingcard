import { Component, Input } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../data/raj-kankotri.data';
import { RajRevealDirective } from '../../raj-shared/raj-reveal.directive';

@Component({
  selector: 'app-raj-v2-family',
  standalone: true,
  imports: [RajRevealDirective],
  templateUrl: './raj-v2-family.component.html',
  styleUrl: './raj-v2-family.component.scss',
})
export class RajV2FamilyComponent {
  @Input({ required: true }) lang: InviteLang = 'gu';

  protected readonly data = RAJ_KANKOTRI_DATA;
}
