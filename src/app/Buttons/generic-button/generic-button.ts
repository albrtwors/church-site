import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-generic-button',
  imports: [],
  templateUrl: './generic-button.html',
  styleUrl: './generic-button.css',
})
export class GenericButton {
  @Input() ButtonCallback: Function | null = null
  


}
