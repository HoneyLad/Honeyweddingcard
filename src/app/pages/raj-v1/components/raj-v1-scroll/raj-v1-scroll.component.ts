import { Component, input, signal } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../../data/raj-kankotri.data';
import { RajRevealDirective } from '../../../raj-shared/raj-reveal.directive';

@Component({
  selector: 'app-raj-v1-scroll',
  standalone: true,
  imports: [RajRevealDirective],
  templateUrl: './raj-v1-scroll.component.html',
  styleUrl: './raj-v1-scroll.component.scss',
})
export class RajV1ScrollComponent {
  readonly lang = input.required<InviteLang>();
  protected readonly data = RAJ_KANKOTRI_DATA;
  protected readonly activeChapter = signal<1 | 2 | 3>(1);

  protected selectChapter(chapter: 1 | 2 | 3): void {
    this.activeChapter.set(chapter);
  }

  protected nextChapter(): void {
    const next = this.activeChapter() === 1 ? 2 : this.activeChapter() === 2 ? 3 : 1;
    this.activeChapter.set(next);
  }
}
