import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnChanges,
  SimpleChanges,
  ViewChild,
  signal,
} from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../data/raj-kankotri.data';
import { RajRevealDirective } from '../../raj-shared/raj-reveal.directive';
import { CountdownParts, formatDigitDisplay } from '../../raj-shared/raj-invite.utils';

@Component({
  selector: 'app-raj-v2-countdown',
  standalone: true,
  imports: [RajRevealDirective],
  templateUrl: './raj-v2-countdown.component.html',
  styleUrl: './raj-v2-countdown.component.scss',
})
export class RajV2CountdownComponent implements AfterViewInit, OnChanges {
  @Input({ required: true }) lang: InviteLang = 'gu';
  @Input({ required: true }) countdown!: CountdownParts;
  @Input({ required: true }) onDownloadIcs!: () => void;

  @ViewChild('scratchCanvas') scratchCanvas?: ElementRef<HTMLCanvasElement>;

  protected readonly data = RAJ_KANKOTRI_DATA;
  protected readonly scratched = signal(false);

  private isDrawing = false;
  private strokeCount = 0;

  ngAfterViewInit(): void {
    this.paintFoilLayer();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['lang'] && !changes['lang'].firstChange && !this.scratched()) {
      this.paintFoilLayer();
    }
  }

  protected num(value: string): string {
    return formatDigitDisplay(value, this.lang);
  }

  protected revealCard(): void {
    this.scratched.set(true);
  }

  protected onPointerDown(event: PointerEvent): void {
    if (this.scratched()) {
      return;
    }
    this.isDrawing = true;
    (event.target as HTMLElement | null)?.setPointerCapture?.(event.pointerId);
    this.scratchAt(event);
  }

  protected onPointerMove(event: PointerEvent): void {
    if (!this.isDrawing || this.scratched()) {
      return;
    }
    this.scratchAt(event);
  }

  protected onPointerUp(): void {
    this.isDrawing = false;
  }

  private scratchAt(event: PointerEvent): void {
    const canvas = this.scratchCanvas?.nativeElement;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((event.clientY - rect.top) / rect.height) * canvas.height;

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    this.strokeCount += 1;
    if (this.strokeCount % 6 === 0) {
      this.checkClearedRatio(ctx, canvas.width, canvas.height);
    }
  }

  private checkClearedRatio(ctx: CanvasRenderingContext2D, w: number, h: number): void {
    try {
      const pixels = ctx.getImageData(0, 0, w, h).data;
      let transparent = 0;
      const sampleStep = 16;
      for (let i = 3; i < pixels.length; i += 4 * sampleStep) {
        if (pixels[i] < 60) {
          transparent += 1;
        }
      }
      const ratio = transparent / (pixels.length / (4 * sampleStep));
      if (ratio >= 0.34) {
        this.scratched.set(true);
      }
    } catch {
      if (this.strokeCount >= 22) {
        this.scratched.set(true);
      }
    }
  }

  private paintFoilLayer(): void {
    const canvas = this.scratchCanvas?.nativeElement;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    const { width: w, height: h } = canvas;
    ctx.globalCompositeOperation = 'source-over';
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#c8b193');
    grad.addColorStop(0.35, '#e2cfb3');
    grad.addColorStop(0.65, '#cbb18b');
    grad.addColorStop(1, '#dfd0b8');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle metallic crosshatch texture
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 1;
    for (let x = -h; x < w + h; x += 14) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + h * 0.45, h);
      ctx.stroke();
    }

    ctx.fillStyle = '#5b141b';
    ctx.font = '600 15px "Noto Sans Gujarati", "Cinzel", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const prompt =
      this.lang === 'gu' ? 'તારીખ જોવા અહીં સ્ક્રેચ કરો ✦' : 'SCRATCH HERE TO REVEAL ✦';
    ctx.fillText(prompt, w / 2, h / 2);
  }
}
