import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class ExperienceComponent {
  experience = {
    role: 'Desarrollador Full-Stack',
    company: 'Banco de Machala',
    location: 'Guayaquil, Ecuador',
    period: 'Marzo 2024 – Presente',
    summary:
      'Desarrollo y mantenimiento de soluciones tecnológicas para el sector financiero, con un enfoque clave en la integridad de los datos, la seguridad de las transacciones y la optimización de la experiencia de usuario.',
    areas: [
      {
        icon: 'database',
        title: 'Backend & Base de Datos',
        text: 'Diseño de Stored Procedures (SQL Server) para operaciones CRUD, validaciones y transacciones. Uso de Dapper y .NET 8. Refactorización de APIs aplicando códigos HTTP semánticos y manejo robusto de excepciones.',
      },
      {
        icon: 'layout-dashboard',
        title: 'Frontend',
        text: 'Desarrollo de formularios reactivos en Angular con validaciones dinámicas. Implementación de patrones de Optimistic UI y mejoras en la experiencia de usuario (UX).',
      },
      {
        icon: 'bug',
        title: 'Diagnóstico y Optimización',
        text: 'Resolución de bugs multicapa utilizando Swagger, Postman y DevTools. Optimización de consultas SQL mediante filtros NULL y análisis de rendimiento.',
      },
      {
        icon: 'shield-check',
        title: 'Seguridad y Auditoría',
        text: 'Integración de auditoría (registro de IP y Usuario) en todas las peticiones, cumpliendo con los estándares de seguridad bancaria y protección de datos.',
      },
    ],
  };
}