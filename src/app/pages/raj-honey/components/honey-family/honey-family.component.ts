import { Component, input } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../../data/raj-kankotri.data';
import { HoneyOrnamentComponent } from '../honey-ornament/honey-ornament.component';
import { HoneyRevealDirective } from '../../raj-honey.directives';

@Component({
  selector: 'app-honey-family',
  standalone: true,
  imports: [HoneyOrnamentComponent, HoneyRevealDirective],
  templateUrl: './honey-family.component.html',
  styleUrl: './honey-family.component.scss',
})
export class HoneyFamilyComponent {
  readonly lang = input.required<InviteLang>();
  protected readonly data = RAJ_KANKOTRI_DATA;
}
