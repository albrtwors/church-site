import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faChurch } from '@fortawesome/free-solid-svg-icons';
import { HeroTitleAndImage } from '../../../components/HeroTitleAndImage/hero-title-and-image/hero-title-and-image';
import { faBible } from '@fortawesome/free-solid-svg-icons';
import { GridDisplay } from "../../../components/grid-display/grid-display";
import { GenericButton } from "../../../Buttons/generic-button/generic-button";
import { RouterLink } from "@angular/router";
import { ActivityCard } from '../../../components/cards/activity-card/activity-card';
@Component({
  selector: 'app-main-page',

  imports: [FontAwesomeModule, ActivityCard, HeroTitleAndImage, GenericButton, RouterLink],
  templateUrl: './main-page.html',
  styleUrl: './main-page.css',
})
export class MainPage {
  //icons
  faChurh = faChurch
  faBible = faBible

  sayHello = () => { alert('hello world') }
}
