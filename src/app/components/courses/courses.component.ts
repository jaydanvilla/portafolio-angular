import { Component } from '@angular/core';

@Component({
  selector: 'app-courses',
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.css'],
  standalone: false
})
export class CoursesComponent {
  courses = [
    {
      name: 'HTML5 y CSS3',
      type: 'Universidad',
      icon: '🌐'
    },
    {
      name: 'Angular',
      type: 'Autodidacta',
      icon: '🅰️'
    },
    {
      name: 'Java + Spring Boot',
      type: 'Autodidacta',
      icon: '☕'
    },
    {
      name: 'JavaScript / TypeScript',
      type: 'Autodidacta',
      icon: '📜'
    },
    {
      name: 'Python (Django, FastAPI)',
      type: 'Autodidacta',
      icon: '🐍'
    }
  ];

  skills = [
    'Código limpio y escalable',
    'Trabajo en equipo',
    'Resolución de problemas',
    'Metodologías ágiles',
    'Documentación técnica'
  ];
}