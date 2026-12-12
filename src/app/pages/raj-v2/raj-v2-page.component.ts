import { AfterViewInit, Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../data/raj-kankotri.data';
import { KANKOTRI_DATA } from '../../data/kankotri.data';
import { WeddingAudioService } from '../../services/wedding-audio.service';
import { RajGalleryPhoto, downloadRajCalendarIcs } from '../raj-shared/raj-invite.utils';
import { RajV2LightboxComponent } from './components/raj-v2-lightbox/raj-v2-lightbox.component';
import { RajV2NavbarComponent, RajV2SectionId } from './components/raj-v2-navbar/raj-v2-navbar.component';
import { RajV2HeroComponent } from './components/raj-v2-hero/raj-v2-hero.component';
import { RajV2PatrikaComponent } from './components/raj-v2-patrika/raj-v2-patrika.component';
import { RajV2EventsComponent } from './components/raj-v2-events/raj-v2-events.component';
import { RajV2GalleryComponent } from './components/raj-v2-gallery/raj-v2-gallery.component';
import { RajV2ContactComponent } from './components/raj-v2-contact/raj-v2-contact.component';
import { RajV2CalendarModalComponent } from './components/raj-v2-calendar-modal/raj-v2-calendar-modal.component';

const SECTION_DOM_IDS: Record<RajV2SectionId, string> = {
  home: 'v2-home',
  nimantran: 'v2-nimantran',
  prasango: 'v2-prasango',
  gallery: 'v2-gallery',
  contact: 'v2-contact',
};

@Component({
  selector: 'app-raj-v2-page',
  standalone: true,
  imports: [
    RajV2NavbarComponent,
    RajV2HeroComponent,
    RajV2PatrikaComponent,
    RajV2EventsComponent,
    RajV2GalleryComponent,
    RajV2ContactComponent,
    RajV2LightboxComponent,
    RajV2CalendarModalComponent,
  ],
  templateUrl: './raj-v2-page.component.html',
  styleUrl: './raj-v2-page.component.scss',
})
export class RajV2PageComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly audioService = inject(WeddingAudioService);

  protected readonly lang = signal<InviteLang>('gu');
  protected readonly activeSection = signal<RajV2SectionId>('home');
  protected readonly selectedDay = signal<0 | 1 | 2 | 3>(0);
  protected readonly lightboxIndex = signal<number | null>(null);
  protected readonly showSaveDate = signal(false);

  protected readonly venue = RAJ_KANKOTRI_DATA.venue;
  protected readonly photos: readonly RajGalleryPhoto[] = KANKOTRI_DATA.storyFrames.extraGallery
    .filter((item) => item.caption !== 'Raj & Honey — Close to the Heart')
    .map((item) => ({
      src: item.src,
      captionEn: item.caption,
      captionGu: item.caption,
      aspect: 'portrait',
    }));

  protected readonly googleCalendarUrl =
    'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' +
    encodeURIComponent('Shubh Vivah: Raj & Honey (Mistri Parivar)') +
    '&dates=20270222T083000Z/20270222T173000Z&details=' +
    encodeURIComponent(
      'Varyatra departs at 2:00 PM from 4/101, Shagun Residency, Ashram Road, Jahangirpura, Surat to Dindoli.'
    ) +
    '&location=' +
    encodeURIComponent('4/101, Shagun Residency, Ashram Road, Jahangirpura, Surat');

  protected readonly activePhoto = computed(() => {
    const idx = this.lightboxIndex();
    return idx === null ? null : this.photos[idx];
  });

  private sectionObserver: IntersectionObserver | null = null;

  ngOnInit(): void {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }

  ngAfterViewInit(): void {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const entries = Object.entries(SECTION_DOM_IDS) as [RajV2SectionId, string][];
    this.sectionObserver = new IntersectionObserver(
      (obsEntries) => {
        for (const entry of obsEntries) {
          if (entry.isIntersecting) {
            const matched = entries.find(([, domId]) => domId === entry.target.id);
            if (matched) {
              this.activeSection.set(matched[0]);
            }
          }
        }
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: 0 }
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
  }

  protected handleLangChange(next: InviteLang): void {
    this.lang.set(next);
  }

  protected scrollToSection(sectionId: RajV2SectionId): void {
    void this.audioService.startOnFirstGesture();
    this.activeSection.set(sectionId);
    if (typeof document === 'undefined' || typeof window === 'undefined') {
      return;
    }
    const target = document.getElementById(SECTION_DOM_IDS[sectionId]);
    if (!target) {
      return;
    }
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const navOffset = window.innerWidth <= 1024 ? 62 : 74;
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - navOffset);
    window.scrollTo({ top, behavior: 'smooth' });
  }

  protected handleHeroDayJump(day: 1 | 2 | 3): void {
    this.selectedDay.set(day);
    this.scrollToSection('prasango');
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

  protected downloadCalendar(): void {
    downloadRajCalendarIcs();
  }
}
