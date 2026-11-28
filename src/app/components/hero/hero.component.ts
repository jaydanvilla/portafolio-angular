import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css'],
  standalone: false,
})
export class HeroComponent {
  // Información personal
  name = 'Jay Jacob Villarreal Barcos';
  title = 'Full Stack Developer';
  specialty = 'Angular | Spring Boot | PostgreSQL';
  description =
    'Ingeniero en Ciencias de la Computación especializado en desarrollo web Full Stack. Apasionado por escribir código limpio, escalable y seguir mejores prácticas.';

  // Método para scroll suave al contacto
  scrollToContact() {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }
}
