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
  changeDetection: ChangeDetectionStrategy.Eager,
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
      title: 'Universidad',
      items: ['HTML5', 'CSS3'],
    },
    {
      icon: 'code-xml',
      title: 'Autodidacta',
      items: ['Angular', 'Java + Spring Boot', 'C# + ASP.NET Core'],
    },
    {
      icon: 'terminal',
      title: 'Desarrollo',
      items: ['JavaScript/TypeScript', 'Python (Django, FastAPI)'],
    },
    {
      icon: 'wrench',
      title: 'Herramientas',
      items: ['Postman', 'Swagger'],
    },
    {
      icon: 'git-branch',
      title: 'Metodologías',
      items: ['SCRUM y Metodologías Ágiles'],
    },
  ];
}
