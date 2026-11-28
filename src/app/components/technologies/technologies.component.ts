import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-technologies',
  templateUrl: './technologies.component.html',
  styleUrls: ['./technologies.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class TechnologiesComponent {
  readonly categories = [
    {
      name: 'Backend',
      icon: 'server',
      items: [
        'Java (Spring Boot, Spring JDBC)',
        'C# (.NET 8, ASP.NET Core, Dapper, LINQ)',
        'Python (Django, FastAPI)',
      ],
    },
    {
      name: 'Frontend',
      icon: 'code-xml',
      items: [
        'Angular (Formularios reactivos, Optimistic UI)',
        'Vue',
        'TypeScript',
        'JavaScript',
        'HTML5',
        'CSS3',
        'Bootstrap',
        'Tailwind CSS',
      ],
    },
    {
      name: 'Bases de Datos',
      icon: 'database',
      items: [
        'SQL Server (Stored Procedures, optimización)',
        'PostgreSQL',
        'MySQL',
        'SQLite',
        'IBM i (AS400 / DB2 for i)',
      ],
    },
    {
      name: 'Seguridad y Arquitectura',
      icon: 'shield-check',
      items: [
        'Autenticación y seguridad con JWT (JSON Web Tokens)',
        'Clean Architecture',
        'Patrón Repositorio',
        'Inyección de Dependencias',
        'APIs RESTful',
      ],
    },
    {
      name: 'Herramientas y Entornos',
      icon: 'wrench',
      items: [
        'Git',
        'GitHub',
        'GitLab',
        'Visual Studio',
        'VS Code',
        'IntelliJ IDEA',
        'NetBeans',
        'Postman',
        'Swagger (OpenAPI)',
        'Microsoft Azure',
        'Netlify',
        'Vercel',
        'Windows',
        'Linux (Mint, Ubuntu)',
      ],
    },
  ];
}