import {
  AfterViewInit,
  Component,
  OnDestroy,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { InviteLang } from '../../data/raj-kankotri.data';
import { WeddingAudioService } from '../../services/wedding-audio.service';
import { RajGalleryPhoto, RAJ_ENGAGEMENT_PHOTOS } from '../raj-shared/raj-invite.utils';
import { HoneyGateComponent } from './components/honey-gate/honey-gate.component';
import { HoneyNavbarComponent, HoneySectionId } from './components/honey-navbar/honey-navbar.component';
import { HoneyHeroComponent } from './components/honey-hero/honey-hero.component';
import { HoneyInviteComponent } from './components/honey-invite/honey-invite.component';
import { HoneyEventsComponent } from './components/honey-events/honey-events.component';
import { HoneyGalleryComponent } from './components/honey-gallery/honey-gallery.component';
import { HoneyFamilyComponent } from './components/honey-family/honey-family.component';
import { HoneyVenueComponent } from './components/honey-venue/honey-venue.component';
import { HoneyLightboxComponent } from './components/honey-lightbox/honey-lightbox.component';

const SECTION_DOM_IDS: Record<HoneySectionId, string> = {
  home: 'hny-home',
  nimantran: 'hny-nimantran',
  prasango: 'hny-prasango',
  gallery: 'hny-gallery',
  parivar: 'hny-parivar',
  sampark: 'hny-sampark',
};

@Component({
  selector: 'app-raj-honey-page',
  standalone: true,
  imports: [
    HoneyGateComponent,
    HoneyNavbarComponent,
    HoneyHeroComponent,
    HoneyInviteComponent,
    HoneyEventsComponent,
    HoneyGalleryComponent,
    HoneyFamilyComponent,
    HoneyVenueComponent,
    HoneyLightboxComponent,
  ],
  templateUrl: './raj-honey-page.component.html',
  styleUrl: './raj-honey-page.component.scss',
})
export class RajHoneyPageComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly audioService = inject(WeddingAudioService);

  protected readonly lang = signal<InviteLang>('gu');
  protected readonly gateOpened = signal(false);
  protected readonly activeSection = signal<HoneySectionId>('home');
  protected readonly lightboxIndex = signal<number | null>(null);

  protected readonly photos: readonly RajGalleryPhoto[] = RAJ_ENGAGEMENT_PHOTOS;

  protected readonly activePhoto = computed(() => {
    const idx = this.lightboxIndex();
    return idx === null ? null : this.photos[idx];
  });

  private sectionObserver: IntersectionObserver | null = null;

  ngOnInit(): void {
    if (typeof document !== 'undefined' && !this.gateOpened()) {
      document.body.style.overflow = 'hidden';
    }
  }

  ngAfterViewInit(): void {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const entries = Object.entries(SECTION_DOM_IDS) as [HoneySectionId, string][];
    this.sectionObserver = new IntersectionObserver(
      (observed) => {
        for (const entry of observed) {
          if (entry.isIntersecting) {
            const matched = entries.find(([, domId]) => domId === entry.target.id);
            if (matched) {
              this.activeSection.set(matched[0]);
            }
          }
        }
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    );
    for (const [, domId] of entries) {
      const el = document.getElementById(domId);
      if (el) {
        this.sectionObserver.observe(el);
      }
    }
  }

  ngOnDestroy(): void {
    this.sectionObserver?.disconnect();
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }

  protected handleOpenGate(): void {
    this.gateOpened.set(true);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
    if (typeof window !== 'undefined') {
      requestAnimationFrame(() => window.dispatchEvent(new Event('honey-opened')));
    }
    void this.audioService.play();
  }

  protected handleLangChange(next: InviteLang): void {
    this.lang.set(next);
  }

  protected scrollToSection(sectionId: HoneySectionId): void {
    void this.audioService.startOnFirstGesture();
    this.activeSection.set(sectionId);
    if (typeof document === 'undefined' || typeof window === 'undefined') {
      return;
    }
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(SECTION_DOM_IDS[sectionId]);
    if (!target) {
      return;
    }
    const navOffset = window.innerWidth <= 1024 ? 16 : 78;
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - navOffset);
    window.scrollTo({ top, behavior: 'smooth' });
  }

  protected openLightbox(index: number): void {
    this.lightboxIndex.set(index);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }
  }

  protected closeLightbox(): void {
    this.lightboxIndex.set(null);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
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
