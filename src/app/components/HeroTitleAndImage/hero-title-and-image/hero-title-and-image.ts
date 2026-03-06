import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-hero-title-and-image',
  imports: [],
  templateUrl: './hero-title-and-image.html',
  styleUrl: './hero-title-and-image.css',
})
export class HeroTitleAndImage {
  @Input() title: string = 'Hello world'
  @Input() img: string = 'url'
  @Input() paragraph: string | null = null
}
