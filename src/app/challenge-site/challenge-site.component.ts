import { Component } from '@angular/core';
import { RouterLinkActive, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-challenge-site',
  standalone: true,
  imports: [RouterLinkActive, RouterLink, RouterOutlet],
  templateUrl: './challenge-site.component.html',
  styleUrl: './challenge-site.component.scss'
})
export class ChallengeSiteComponent {
}
