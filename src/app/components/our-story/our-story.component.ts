import { Component } from '@angular/core';
import { WEDDING_DATA } from '../../data/wedding.data';
import { RoyalRevealDirective } from '../../pages/royal/royal-reveal.directive';

@Component({
  selector: 'app-our-story',
  standalone: true,
  imports: [RoyalRevealDirective],
  templateUrl: './our-story.component.html',
  styleUrl: './our-story.component.scss',
})
export class OurStoryComponent {
  protected readonly story = WEDDING_DATA.story;
}
