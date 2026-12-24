import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { WeddingAudioService } from '../../services/wedding-audio.service';

@Component({
  selector: 'app-music-player',
  standalone: true,
  templateUrl: './music-player.component.html',
  styleUrl: './music-player.component.scss',
})
export class MusicPlayerComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('ytHost', { static: true }) private ytHost!: ElementRef<HTMLElement>;

  protected readonly audioService = inject(WeddingAudioService);
  private readonly router = inject(Router);
  protected readonly isRoyalRoute = signal(false);
  protected readonly isGroomRoute = signal(false);
  protected readonly groomVariant = signal<'v1' | 'v2' | null>(null);

  private routerSub: Subscription | null = null;
  private autoStartTimer: ReturnType<typeof setTimeout> | null = null;
  private gestureHandler = () => {
    void this.audioService.startOnFirstGesture();
  };

  ngOnInit(): void {
    this.updateRouteFlag(this.router.url);
    this.routerSub = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => this.updateRouteFlag(event.urlAfterRedirects));

    if (typeof window !== 'undefined') {
      window.addEventListener('pointerdown', this.gestureHandler, { capture: true, passive: true });
      window.addEventListener('touchstart', this.gestureHandler, { capture: true, passive: true });
      window.addEventListener('touchend', this.gestureHandler, { capture: true, passive: true });
      window.addEventListener('click', this.gestureHandler, { capture: true, passive: true });
      window.addEventListener('keydown', this.gestureHandler, { capture: true, passive: true });
    }
  }

  ngAfterViewInit(): void {
    if (this.ytHost?.nativeElement) {
      this.audioService.initYouTubePlayer(this.ytHost.nativeElement);
      void this.audioService.autoStart();
      if (typeof window !== 'undefined') {
        this.autoStartTimer = setTimeout(() => {
          if (!this.audioService.isPlaying()) {
            void this.audioService.autoStart();
          }
        }, 800);
      }
    }
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
    if (this.autoStartTimer) {
      clearTimeout(this.autoStartTimer);
      this.autoStartTimer = null;
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('pointerdown', this.gestureHandler, { capture: true });
      window.removeEventListener('touchstart', this.gestureHandler, { capture: true });
      window.removeEventListener('touchend', this.gestureHandler, { capture: true });
      window.removeEventListener('click', this.gestureHandler, { capture: true });
      window.removeEventListener('keydown', this.gestureHandler, { capture: true });
    }
  }

  protected toggleMusic(): void {
    void this.audioService.toggle();
  }

  private updateRouteFlag(url: string): void {
    const isGroom = url.startsWith('/raj') || url.startsWith('/shubh-vivah');
    const variant = url.startsWith('/raj-v2') ? 'v2' : url.startsWith('/shubh-vivah') ? 'v1' : null;
    this.isGroomRoute.set(isGroom);
    this.isRoyalRoute.set(url.startsWith('/shubh-lagna') || isGroom);
    this.groomVariant.set(variant);
    if (variant === 'v1') {
      this.audioService.setVideoId('Vjt_tfcJ3Qw', 12);
    } else if (variant === 'v2') {
      this.audioService.setVideoId('BddP6PYo2gs', 0);
    } else if (isGroom) {
      this.audioService.setVideoId('4vFw1dzXQDs', 0);
    } else if (url.startsWith('/shubh-lagna')) {
      this.audioService.setVideoId('GMs445idyVY', 0);
    } else {
      this.audioService.setVideoId('MWT0Bg1D1P4', 0);
    }
  }
}
