import { Component } from '@angular/core';

@Component({
  selector: 'app-technologies',
  templateUrl: './technologies.component.html',
  styleUrls: ['./technologies.component.css'],
  standalone: false,
})
export class TechnologiesComponent {
  // Categorías y tecnologías
  technologies = {
    frontend: {
      name: 'Frontend',
      icon: '🎨',
      items: [
        { name: 'Angular', color: 'bg-red-600', textColor: 'text-white' },
        { name: 'TypeScript', color: 'bg-blue-600', textColor: 'text-white' },
        { name: 'JavaScript', color: 'bg-yellow-500', textColor: 'text-gray-800' },
        { name: 'HTML5', color: 'bg-orange-600', textColor: 'text-white' },
        { name: 'CSS3', color: 'bg-blue-500', textColor: 'text-white' },
        { name: 'Tailwind CSS', color: 'bg-teal-500', textColor: 'text-white' },
        { name: 'Bootstrap', color: 'bg-purple-600', textColor: 'text-white' },
      ],
    },
    backend: {
      name: 'Backend',
      icon: '⚙️',
      items: [
        { name: 'Java', color: 'bg-orange-700', textColor: 'text-white' },
        { name: 'Spring Boot', color: 'bg-green-700', textColor: 'text-white' },
        { name: 'Python', color: 'bg-blue-700', textColor: 'text-white' },
        { name: 'Django', color: 'bg-emerald-700', textColor: 'text-white' },
        { name: 'FastAPI', color: 'bg-teal-700', textColor: 'text-white' },
        { name: 'C#', color: 'bg-purple-700', textColor: 'text-white' },
        { name: 'ASP.NET Core', color: 'bg-indigo-700', textColor: 'text-white' },
      ],
    },
    database: {
      name: 'Bases de Datos',
      icon: '🗄️',
      items: [
        { name: 'PostgreSQL', color: 'bg-indigo-600', textColor: 'text-white' },
        { name: 'MySQL', color: 'bg-sky-600', textColor: 'text-white' },
        { name: 'SQL Server', color: 'bg-red-700', textColor: 'text-white' },
        { name: 'SQLite', color: 'bg-blue-800', textColor: 'text-white' },
      ],
    },
    tools: {
      name: 'Herramientas',
      icon: '🛠️',
      items: [
        { name: 'Git', color: 'bg-orange-600', textColor: 'text-white' },
        { name: 'GitHub', color: 'bg-gray-800', textColor: 'text-white' },
        { name: 'VS Code', color: 'bg-sky-600', textColor: 'text-white' },
        { name: 'NetBeans', color: 'bg-blue-600', textColor: 'text-white' },
        { name: 'Netlify', color: 'bg-teal-500', textColor: 'text-white' },
        { name: 'Vercel', color: 'bg-gray-700', textColor: 'text-white' },
        { name: 'Postman', color: 'bg-orange-600', textColor: 'text-white' },
        { name: 'Swagger', color: 'bg-green-600', textColor: 'text-white' },
      ],
    },
    inProgress: {
      name: 'En Estudio',
      icon: '📚',
      items: [
        { name: 'Docker', color: 'bg-blue-500', textColor: 'text-white' },
        { name: 'Node.js', color: 'bg-green-600', textColor: 'text-white' },
        { name: 'Express', color: 'bg-gray-600', textColor: 'text-white' },
      ],
    },
  };

  // Obtener las claves para iterar
  getCategories() {
    return Object.keys(this.technologies);
  }
}
