import { Component, input, signal } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../../data/raj-kankotri.data';
import { RajRevealDirective } from '../../../raj-shared/raj-reveal.directive';
import { RajV2OrnamentsComponent } from '../raj-v2-ornaments/raj-v2-ornaments.component';

type PatrikaChapter = 'invite' | 'elders' | 'kids';

@Component({
  selector: 'app-raj-v2-patrika',
  standalone: true,
  imports: [RajRevealDirective, RajV2OrnamentsComponent],
  templateUrl: './raj-v2-patrika.component.html',
  styleUrl: './raj-v2-patrika.component.scss',
})
export class RajV2PatrikaComponent {
  readonly lang = input.required<InviteLang>();

  protected readonly data = RAJ_KANKOTRI_DATA;
  protected readonly chapter = signal<PatrikaChapter>('invite');

  protected setChapter(next: PatrikaChapter): void {
    this.chapter.set(next);
  }

  protected advanceChapter(): void {
    const order: PatrikaChapter[] = ['invite', 'elders', 'kids'];
    const nextIdx = (order.indexOf(this.chapter()) + 1) % order.length;
    this.chapter.set(order[nextIdx]);
  }
}
