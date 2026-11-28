import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class AboutComponent {
  readonly aboutText =
    'Desarrollador Full-Stack con experiencia comprobada en el sector financiero. Especializado en el diseño e implementación de soluciones robustas, seguras y escalables, con sólido dominio de Java (Spring Boot), C# (ASP.NET Core) y Angular. Experto en integración de sistemas legados y optimización de Bases de Datos Relacionales.';

  readonly aboutText2 =
    'He trabajado integrando sistemas legados, optimizando consultas y construyendo interfaces con Angular. Mi enfoque combina Clean Architecture, buenas prácticas y mejora continua para entregar software mantenible y de alto rendimiento.';

  readonly quickInfo = [
    { icon: 'map-pin', label: 'Ubicación', value: 'Guayaquil, Ecuador' },
    { icon: 'briefcase', label: 'Rol', value: 'Desarrollador Full-Stack' },
    { icon: 'clock', label: 'Disponibilidad', value: 'Inmediata' },
    { icon: 'target', label: 'Enfoque', value: 'Backend · Frontend · Datos' },
  ];

  readonly stack = [
    'Java',
    'Spring Boot',
    'C# / .NET 8',
    'Angular',
    'SQL Server',
    'PostgreSQL',
    'TypeScript',
    'Python',
  ];

  readonly tools = ['Git', 'GitHub', 'GitLab', 'Azure', 'Docker', 'Postman', 'Swagger'];

  downloadCV(): void {
    const link = document.createElement('a');
    link.href = '/cv_jay_2026.pdf';
    link.download = 'Jay_Villarreal_CV_2026.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
