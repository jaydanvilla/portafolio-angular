import { ChangeDetectionStrategy, Component } from '@angular/core';

interface SocialLink {
  name: string;
  href: string;
  icon: string;
}

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class FooterComponent {
  readonly currentYear = new Date().getFullYear();

  readonly quickLinks = [
    { name: 'Inicio', href: '#hero' },
    { name: 'Sobre mí', href: '#about' },
    { name: 'Experiencia', href: '#experience' },
    { name: 'Tecnologías', href: '#technologies' },
    { name: 'Proyectos', href: '#projects' },
    { name: 'Formación', href: '#education' },
    { name: 'Contacto', href: '#contact' },
  ];

  readonly socialLinks: SocialLink[] = [
    {
      name: 'GitHub',
      href: 'https://github.com/jaydanvilla',
      icon: 'github',
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/jacob-villarreal-27b2b5294/',
      icon: 'linkedin',
    },
  ];
}
