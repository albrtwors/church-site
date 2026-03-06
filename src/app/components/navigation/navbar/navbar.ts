import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { LinkTemplate } from '../link-template/link-template';
import { faArrowCircleDown, faCoffee } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-navbar',
  imports: [RouterModule, CommonModule, FontAwesomeModule, LinkTemplate],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  protected readonly title = signal('ChurchSite');
  isExpanded = signal(false);
  faCoffee = faCoffee;
  faArrowCircleDown = faArrowCircleDown
}
