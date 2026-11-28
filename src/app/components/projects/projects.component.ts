import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css'],
  standalone: false
})
export class ProjectsComponent {
  projects = [
    {
      id: 1,
      name: 'Instituto Guayaquil Central',
      description: 'Aplicación web para gestión educativa. Incluye dashboard responsivo y manejo de datos académicos del horario.',
      image: 'IGC-Kennedy.jpg',
      techStack: ['Angular', 'Tailwind CSS'],
      demoUrl: 'https://instituto-guayaquil-central.netlify.app/',
      githubUrl: 'https://github.com/jaydanvilla',
      featured: true
    },
    {
      id: 2,
      name: 'Case Seguridad Demo',
      description: 'Frontend profesional para empresa de seguridad. Interfaz limpia, rápida y enfocada en experiencia de usuario.',
      image: 'Caseguridad.jpg',
      techStack: ['Angular', 'Bootstrap', 'API simulada'],
      demoUrl: 'https://caseguridad-demo-2026.netlify.app/',
      githubUrl: 'https://github.com/jaydanvilla',
      featured: true
    }
  ];
}