import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class AboutComponent {
  readonly aboutText =
    'Ingeniero en Ciencias de la Computación con experiencia comprobada en el sector financiero (Banco de Machala). Me especializo en el diseño e implementación de soluciones robustas, seguras y escalables, con sólido dominio de Java (Spring Boot), C# (.NET 8) y Angular.';

  readonly aboutText2 =
    'He trabajado integrando sistemas legados con tecnologías modernas, optimizando consultas y construyendo interfaces de usuario dinámicas. Mi enfoque combina Clean Architecture, patrones de diseño y mejora continua para entregar software mantenible y de alto rendimiento.';

  readonly quickInfo = [
    { icon: 'map-pin', label: 'Ubicación', value: 'Guayaquil, Ecuador' },
    { icon: 'briefcase', label: 'Rol', value: 'Desarrollador Full-Stack' },
    { icon: 'clock', label: 'Disponibilidad', value: 'Inmediata' },
    { icon: 'target', label: 'Enfoque', value: 'Backend · Frontend · Datos' },
  ];

  readonly stack = [
    'Java', 'Spring Boot', 'C# / .NET 8', 'Angular', 
    'SQL Server', 'PostgreSQL', 'TypeScript', 'Python',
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