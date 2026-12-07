import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../data/raj-kankotri.data';
import { WeddingAudioService } from '../../services/wedding-audio.service';
import {
  RAJ_ENGAGEMENT_PHOTOS,
  computeRajCountdown,
  downloadRajCalendarIcs,
  formatDigitDisplay,
} from '../raj-shared/raj-invite.utils';
import { RajLightboxComponent } from '../raj-shared/raj-lightbox.component';
import { RajRevealDirective } from '../raj-shared/raj-reveal.directive';
import { RajV1EventsComponent } from './components/raj-v1-events.component';
import { RajV1FamilyComponent } from './components/raj-v1-family.component';

@Component({
  selector: 'app-raj-v1-page',
  standalone: true,
  imports: [
    RajRevealDirective,
    RajLightboxComponent,
    RajV1EventsComponent,
    RajV1FamilyComponent,
  ],
  templateUrl: './raj-v1-page.component.html',
  styleUrl: './raj-v1-page.component.scss',
})
export class RajV1PageComponent implements OnInit, OnDestroy {
  private readonly audioService = inject(WeddingAudioService);

  protected readonly data = RAJ_KANKOTRI_DATA;
  protected readonly lang = signal<InviteLang>('gu');
  protected readonly coverOpened = signal(false);
  protected readonly countdown = signal(computeRajCountdown());
  protected readonly lightboxIndex = signal<number | null>(null);
  protected readonly photos = RAJ_ENGAGEMENT_PHOTOS;

  protected readonly activePhoto = computed(() => {
    const idx = this.lightboxIndex();
    return idx === null ? null : this.photos[idx];
  });

  private timerId: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    if (typeof document !== 'undefined' && !this.coverOpened()) {
      document.body.style.overflow = 'hidden';
    }
    this.timerId = setInterval(() => {
      this.countdown.set(computeRajCountdown());
    }, 1000);
  }

  ngOnDestroy(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
    }
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }

  protected openInvitation(): void {
    this.coverOpened.set(true);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
    if (typeof window !== 'undefined') {
      requestAnimationFrame(() => window.dispatchEvent(new Event('raj-cover-opened')));
    }
    void this.audioService.play();
  }

  protected setLang(next: InviteLang): void {
    this.lang.set(next);
  }

  protected num(value: string): string {
    return formatDigitDisplay(value, this.lang());
  }

  protected saveDate(): void {
    downloadRajCalendarIcs();
  }

  protected openLightbox(index: number): void {
    this.lightboxIndex.set(index);
  }

  protected closeLightbox(): void {
    this.lightboxIndex.set(null);
  }

  protected stepLightbox(delta: number): void {
    const current = this.lightboxIndex();
    if (current === null) {
      return;
    }
    const len = this.photos.length;
    this.lightboxIndex.set((current + delta + len) % len);
  }
}
