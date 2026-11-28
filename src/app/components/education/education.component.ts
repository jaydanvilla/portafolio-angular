import { ChangeDetectionStrategy, Component } from '@angular/core';

interface CourseGroup {
  icon: string;
  title: string;
  items: string[];
}

@Component({
  selector: 'app-education',
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class EducationComponent {
  readonly formalEducation = {
    degree: 'Ingeniería en Ciencias de la Computación',
    institution: 'Universidad Agraria del Ecuador',
    location: 'Guayaquil, Ecuador',
    period: '2018 - 2025',
  };

  readonly courseGroups: CourseGroup[] = [
    {
      icon: 'globe',
      title: 'Fundamentos Académicos',
      items: ['HTML5', 'CSS3', 'Algoritmos', 'Estructuras de Datos'],
    },
    {
      icon: 'code-xml',
      title: 'Desarrollo Autodidacta',
      items: ['Angular', 'Java + Spring Boot', 'C# + ASP.NET Core', 'Python (Django/FastAPI)'],
    },
    {
      icon: 'terminal',
      title: 'Lenguajes y Frameworks',
      items: ['TypeScript', 'JavaScript', 'Vue', 'SQL (SQL Server/PostgreSQL)'],
    },
    {
      icon: 'wrench',
      title: 'Herramientas y DevOps',
      items: ['Git / GitHub / GitLab', 'Postman', 'Swagger', 'Docker (En curso)', 'Azure'],
    },
    {
      icon: 'git-branch',
      title: 'Metodologías y Arquitectura',
      items: ['SCRUM', 'Clean Architecture', 'Optimistic UI', 'APIs RESTful'],
    },
  ];
}