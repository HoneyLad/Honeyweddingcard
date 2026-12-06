import { Component } from '@angular/core';
import { WEDDING_DATA } from '../../data/wedding.data';

@Component({
  selector: 'app-our-story',
  standalone: true,
  templateUrl: './our-story.component.html',
  styleUrl: './our-story.component.scss',
})
export class OurStoryComponent {
  protected readonly story = WEDDING_DATA.story;
}
