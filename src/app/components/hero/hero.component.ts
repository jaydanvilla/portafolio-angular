import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class HeroComponent {
  readonly summary =
    'Desarrollador Full-Stack con experiencia comprobada en el sector financiero. Especializado en el diseño e implementación de soluciones robustas, seguras y escalables, con sólido dominio de Java (Spring Boot), C# (ASP.NET Core) y Angular. Experto en integración de sistemas legados y optimización de Bases de Datos Relacionales.';

  readonly specialties = [
    { label: 'Angular', icon: 'code-xml' },
    { label: 'Spring Boot', icon: 'server' },
    { label: '.NET 8', icon: 'cpu' },
    { label: 'SQL Server', icon: 'database' },
  ];

  readonly profileItems = [
    {
      icon: 'graduation-cap',
      label: 'Ingeniería en Ciencias de la Computación',
      value: 'Universidad Agraria del Ecuador',
    },
    {
      icon: 'briefcase',
      label: 'Desarrollador Full-Stack',
      value: 'Banco de Machala · Marzo 2024 – Presente',
    },
    {
      icon: 'map-pin',
      label: 'Guayaquil, Ecuador',
      value: 'Disponibilidad inmediata',
    },
    {
      icon: 'shield-check',
      label: 'Enfoque profesional',
      value: 'Backend, frontend y bases de datos',
    },
  ];
}
