import { Component, input } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../../data/raj-kankotri.data';
import { HoneyOrnamentComponent } from '../honey-ornament/honey-ornament.component';
import { HoneyRevealDirective } from '../../raj-honey.directives';

@Component({
  selector: 'app-honey-invite',
  standalone: true,
  imports: [HoneyOrnamentComponent, HoneyRevealDirective],
  templateUrl: './honey-invite.component.html',
  styleUrl: './honey-invite.component.scss',
})
export class HoneyInviteComponent {
  readonly lang = input.required<InviteLang>();
  protected readonly data = RAJ_KANKOTRI_DATA;
}
