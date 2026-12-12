import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../data/raj-kankotri.data';
import { RajRevealDirective } from '../../raj-shared/raj-reveal.directive';

@Component({
  selector: 'app-raj-v2-palace',
  standalone: true,
  imports: [RajRevealDirective],
  templateUrl: './raj-v2-palace.component.html',
  styleUrl: './raj-v2-palace.component.scss',
})
export class RajV2PalaceComponent {
  @Input({ required: true }) lang: InviteLang = 'gu';
  @Output() langChange = new EventEmitter<InviteLang>();

  protected readonly data = RAJ_KANKOTRI_DATA;
  protected readonly jharokhaOpen = signal(false);

  protected toggleJharokha(): void {
    this.jharokhaOpen.update((v) => !v);
  }
}
