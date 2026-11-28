import { ChangeDetectionStrategy, Component } from '@angular/core';

interface ContactLink {
  name: string;
  description: string;
  href: string;
  icon: string;
}

interface Badge {
  label: string;
  icon: string;
}

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class ContactComponent {
  readonly location = 'Guayaquil, Ecuador';

  readonly links: ContactLink[] = [
    {
      name: 'GitHub',
      description: 'Repositorios y proyectos',
      href: 'https://github.com/jaydanvilla',
      icon: 'github',
    },
    {
      name: 'LinkedIn',
      description: 'Perfil profesional',
      href: 'https://www.linkedin.com/in/jacob-villarreal-27b2b5294/',
      icon: 'linkedin',
    },
  ];

  readonly modalities: Badge[] = [
    { label: 'Remoto', icon: 'house' },
    { label: 'Híbrido', icon: 'building-2' },
    { label: 'Presencial (Guayaquil)', icon: 'map-pin' },
  ];

  readonly availability: Badge[] = [
    { label: 'Inmediata', icon: 'clock' },
    { label: 'Full Time', icon: 'briefcase' },
    { label: 'Part Time', icon: 'clock' },
    { label: 'Freelance', icon: 'globe' },
  ];

  downloadCV(): void {
    const link = document.createElement('a');
    link.href = '/cv_jay_2026.pdf';
    link.download = 'Jay_Villarreal_CV_2026.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
