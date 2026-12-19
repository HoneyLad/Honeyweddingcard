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
  private gestureHandler = () => {
    void this.audioService.startOnFirstGesture();
  };

  ngOnInit(): void {
    this.updateRouteFlag(this.router.url);
    this.routerSub = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => this.updateRouteFlag(event.urlAfterRedirects));

    if (typeof window !== 'undefined') {
      window.addEventListener('pointerdown', this.gestureHandler, { once: true, passive: true });
    }
  }

  ngAfterViewInit(): void {
    if (this.ytHost?.nativeElement) {
      this.audioService.initYouTubePlayer(this.ytHost.nativeElement);
    }
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
    if (typeof window !== 'undefined') {
      window.removeEventListener('pointerdown', this.gestureHandler);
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
    if (variant === 'v1' || variant === 'v2') {
      this.audioService.setVideoId('BddP6PYo2gs', 0);
    } else if (isGroom) {
      this.audioService.setVideoId('4vFw1dzXQDs', 0);
    } else if (url.startsWith('/shubh-lagna')) {
      this.audioService.setVideoId('GMs445idyVY', 14);
    } else {
      this.audioService.setVideoId('MWT0Bg1D1P4', 0);
    }
  }
}
