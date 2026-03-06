import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faCoffee, faArrowCircleDown } from '@fortawesome/free-solid-svg-icons';
import { LinkTemplate } from './components/navigation/link-template/link-template';
import { Navbar } from "./components/navigation/navbar/navbar";
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule, CommonModule, FontAwesomeModule, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ChurchSite');
  isExpanded = signal(false);
  faCoffee = faCoffee;
  faArrowCircleDown = faArrowCircleDown
}
