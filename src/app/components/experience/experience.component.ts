import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class ExperienceComponent {
  experience = {
    role: 'Desarrollador Full-Stack',
    company: 'Banco de Machala',
    location: 'Guayaquil, Ecuador',
    period: 'Marzo 2024 – Presente',
    summary:
      'Desarrollo y mantenimiento de soluciones para el sector financiero, con foco en integridad de datos, seguridad y experiencia de usuario.',
    areas: [
      {
        icon: 'database',
        title: 'Backend & BD',
        text: 'Stored Procedures (SQL Server) para CRUD, validaciones y transacciones. Uso de Dapper y .NET 8. Refactorización de APIs con códigos HTTP semánticos y manejo de excepciones.',
      },
      {
        icon: 'layout-dashboard',
        title: 'Frontend',
        text: 'Formularios reactivos en Angular con validaciones dinámicas. Implementación de Optimistic UI y mejoras UX.',
      },
      {
        icon: 'bug',
        title: 'Diagnóstico',
        text: 'Resolución de bugs entre capas usando Swagger, Postman y DevTools. Optimización de consultas con filtros NULL.',
      },
      {
        icon: 'shield-check',
        title: 'Seguridad',
        text: 'Integración de auditoría (IP, Usuario) en todas las peticiones, cumpliendo estándares bancarios.',
      },
    ],
  };
}
