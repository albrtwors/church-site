import { Component, Input, NgModule } from '@angular/core';
import { FontAwesomeModule, IconDefinition } from '@fortawesome/angular-fontawesome';
import { faChurch } from '@fortawesome/free-solid-svg-icons';

interface Item {
  title?: string
  icon?: IconDefinition
}

@Component({
  selector: 'app-grid-display',
  imports: [FontAwesomeModule],
  templateUrl: './grid-display.html',
  styleUrl: './grid-display.css',
})
export class GridDisplay {
  faChurh = faChurch
  @Input() title: string | null = null
  @Input() items: Array<Item> | null = null

}
