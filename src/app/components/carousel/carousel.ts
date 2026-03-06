import { Component, ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-carousel',
  templateUrl: './carousel.html',
  styleUrl: './carousel.css',
  styles: []
})
export class CarouselComponent {

  // Referencia al contenedor del carrusel
  @ViewChild('carouselContainer') carouselContainer!: ElementRef;

  items = [
    {
      title: 'Servicio Dominical',
      description: '8:00 AM a 12:00 PM',
      category: 'Domingo',
      image: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=500&auto=format&fit=crop&q=60'
    },
    {
      title: 'Servicio de Oración',
      description: '4:00 PM a 5:30 PM',
      category: 'Martes',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&auto=format&fit=crop&q=60'
    },
    {
      title: 'Servicio de Jóvenes',
      description: '8:00 AM a 10:30 AM',
      category: 'Sábado',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&auto=format&fit=crop&q=60'
    },

  ];

  scroll(direction: 'left' | 'right') {
    const container = this.carouselContainer.nativeElement;

    // Ancho de una card + gap (approx 300px + 24px)
    const cardWidth = 320;

    if (direction === 'left') {
      container.scrollBy({ left: -cardWidth, behavior: 'smooth' });
    } else {
      container.scrollBy({ left: cardWidth, behavior: 'smooth' });
    }
  }
}