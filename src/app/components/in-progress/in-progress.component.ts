import { Component } from '@angular/core';

@Component({
  selector: 'app-in-progress',
  templateUrl: './in-progress.component.html',
  styleUrls: ['./in-progress.component.css'],
  standalone: false,
})
export class InProgressComponent {
  studyingItems = [
    {
      name: 'Docker',
      icon: '🐳',
      description: 'Contenerización de aplicaciones para entornos de desarrollo y producción',
      progress: 60,
      status: 'En curso',
      color: 'blue',
    },
    {
      name: 'Node.js / Express',
      icon: '🟢',
      description: 'Desarrollo de backend con JavaScript/TypeScript',
      progress: 40,
      status: 'En curso',
      color: 'green',
    },
    {
      name: 'JWT / Autenticación',
      icon: '🔐',
      description: 'Autenticación y autorización con JSON Web Tokens para APIs RESTful',
      progress: 50,
      status: 'En curso',
      color: 'purple',
    },
  ];

  nextSteps = [
    'CI/CD con GitHub Actions',
    'WebSockets (Socket.io)',
    'Prisma / TypeORM',
    'Testing avanzado (Jasmine/JUnit)',
  ];

  // Método para obtener el color de la barra de progreso
  getProgressColor(color: string): string {
    const colors: { [key: string]: string } = {
      blue: 'bg-blue-500',
      green: 'bg-green-500',
      purple: 'bg-purple-500',
      orange: 'bg-orange-500',
    };
    return colors[color] || 'bg-blue-500';
  }
}
