import { Component } from '@angular/core';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { HeroComponent } from '../../components/hero/hero.component';
import { OurStoryComponent } from '../../components/our-story/our-story.component';
import { CountdownComponent } from '../../components/countdown/countdown.component';
import { EventsComponent } from '../../components/events/events.component';
import { VenueComponent } from '../../components/venue/venue.component';
import { GalleryComponent } from '../../components/gallery/gallery.component';
import { FooterComponent } from '../../components/footer/footer.component';

@Component({
  selector: 'app-classic-page',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    OurStoryComponent,
    CountdownComponent,
    EventsComponent,
    VenueComponent,
    GalleryComponent,
    FooterComponent,
  ],
  template: `
    <app-navbar />
    <main>
      <app-hero />
      <app-our-story />
      <app-countdown />
      <app-events />
      <app-venue />
      <app-gallery />
    </main>
    <app-footer />
  `,
})
export class ClassicPageComponent {}
