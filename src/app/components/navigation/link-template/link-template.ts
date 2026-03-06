import { Component, Input, Output } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-link-template',
  imports: [RouterLink],
  templateUrl: './link-template.html',
  styleUrl: './link-template.css',
})
export class LinkTemplate {
  @Input() link: String = '/'
  @Input() divToArrive: String = 'Bienvenido'
  @Input() text: String = 'Bienvenido'
}
