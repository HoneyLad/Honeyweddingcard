import { Component, HostListener, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../data/raj-kankotri.data';
import { WeddingAudioService } from '../../services/wedding-audio.service';
import {
  RAJ_ENGAGEMENT_PHOTOS,
  computeRajCountdown,
  downloadRajCalendarIcs,
} from '../raj-shared/raj-invite.utils';
import { RajLightboxComponent } from '../raj-shared/raj-lightbox.component';
import { RajV2CountdownComponent } from './components/raj-v2-countdown.component';
import { RajV2FamilyComponent } from './components/raj-v2-family.component';
import { RajV2GalleryComponent } from './components/raj-v2-gallery.component';
import { RajV2GateComponent } from './components/raj-v2-gate.component';
import { RajV2PalaceComponent } from './components/raj-v2-palace.component';
import { RajV2ScrollsComponent } from './components/raj-v2-scrolls.component';
import { RajV2VenueComponent } from './components/raj-v2-venue.component';

@Component({
  selector: 'app-raj-v2-page',
  standalone: true,
  imports: [
    RajV2GateComponent,
    RajV2PalaceComponent,
    RajV2CountdownComponent,
    RajV2ScrollsComponent,
    RajV2FamilyComponent,
    RajV2GalleryComponent,
    RajV2VenueComponent,
    RajLightboxComponent,
  ],
  templateUrl: './raj-v2-page.component.html',
  styleUrl: './raj-v2-page.component.scss',
})
export class RajV2PageComponent implements OnInit, OnDestroy {
  private readonly audioService = inject(WeddingAudioService);

  protected readonly data = RAJ_KANKOTRI_DATA;
  protected readonly lang = signal<InviteLang>('gu');
  protected readonly gateOpened = signal(false);
  protected readonly scrolledPastHero = signal(false);
  protected readonly countdown = signal(computeRajCountdown());
  protected readonly lightboxIndex = signal<number | null>(null);
  protected readonly photos = RAJ_ENGAGEMENT_PHOTOS;

  protected readonly activePhoto = computed(() => {
    const idx = this.lightboxIndex();
    return idx === null ? null : this.photos[idx];
  });

  protected readonly downloadIcs = (): void => downloadRajCalendarIcs();

  private timerId: ReturnType<typeof setInterval> | null = null;

  @HostListener('window:scroll')
  protected onWindowScroll(): void {
    if (typeof window !== 'undefined') {
      this.scrolledPastHero.set(window.scrollY > 420);
    }
  }

  ngOnInit(): void {
    if (typeof document !== 'undefined' && !this.gateOpened()) {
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

  protected onGateOpened(): void {
    this.gateOpened.set(true);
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

  protected scrollTo(sectionId: string, event: Event): void {
    event.preventDefault();
    if (typeof document !== 'undefined') {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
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
