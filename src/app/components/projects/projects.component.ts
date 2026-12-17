import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Project {
  id: number;
  name: string;
  architecture?: string;
  description: string;
  image: string;
  techStack: string[];
  demoUrl: string;
  githubUrl: string;
  backendGithubUrl?: string;
  featured: boolean;
}

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class ProjectsComponent {
  readonly projects: Project[] = [
    {
      id: 1,
      name: 'Instituto Guayaquil Central',
      architecture: 'Full-Stack',
      description:
        'Plataforma web integral para la gestión académica e institucional. Incluye portal público interactivo (horarios en tarjetas, tablero y calendario imprimible, credenciales 3D de docentes y contacto) junto con un panel administrativo protegido con JWT para gestionar cursos, instructores y solicitudes en tiempo real.',
      image: 'IGC-Kennedy.jpg',
      techStack: [
        'Angular',
        'TypeScript',
        'Tailwind CSS',
        'Spring Boot',
        'Java',
        'Spring Security / JWT',
        'PostgreSQL (Supabase)',
        'REST API',
      ],
      demoUrl: 'https://instituto-guayaquil-central.netlify.app/',
      githubUrl: 'https://github.com',
      backendGithubUrl: 'https://github.com',
      featured: true,
    },
    {
      id: 2,
      name: 'Case Seguridad Demo',
      architecture: 'Frontend',
      description:
        'Aplicación web corporativa para empresa de seguridad privada y protección VIP. Interfaz moderna, responsiva y optimizada para conversión con presentación de servicios, certificaciones y formularios dinámicos.',
      image: 'Caseguridad.jpg',
      techStack: ['Angular', 'TypeScript', 'Bootstrap', 'REST API Simulada'],
      demoUrl: 'https://caseguridad-demo-2026.netlify.app/',
      githubUrl: 'https://github.com/jaydanvilla',
      featured: true,
    },
  ];
}
