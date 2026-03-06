import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-activity-card',
  imports: [],
  templateUrl: './activity-card.html',
  styleUrl: './activity-card.css',
})
export class ActivityCard {
  @Input() day: string = 'Domingo'
  @Input() title: string = 'Servicio Dominical'
  @Input() description: string = 'Dia de Reunion entre hermanos'
}
