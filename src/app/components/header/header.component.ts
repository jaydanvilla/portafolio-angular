import { ChangeDetectionStrategy, ChangeDetectorRef, Component, HostListener, OnInit, inject } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush, // Mejor rendimiento
  standalone: false,
})
export class HeaderComponent implements OnInit {
  private readonly cdr = inject(ChangeDetectorRef);

  isMenuOpen = false;
  isScrolled = false;
  activeSection = 'hero';

  readonly links = [
    { name: 'Inicio', href: '#hero' },
    { name: 'Sobre mí', href: '#about' },
    { name: 'Experiencia', href: '#experience' },
    { name: 'Tecnologías', href: '#technologies' },
    { name: 'Proyectos', href: '#projects' },
    { name: 'Formación', href: '#education' },
    { name: 'Contacto', href: '#contact' },
  ];

  ngOnInit(): void {
    this.updateActiveSection();
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    const isCurrentlyScrolled = window.scrollY > 8;
    
    // Solo actualizamos si el estado cambió para evitar repintados innecesarios
    if (this.isScrolled !== isCurrentlyScrolled) {
      this.isScrolled = isCurrentlyScrolled;
      this.cdr.detectChanges(); // Forzamos la actualización en modo OnPush
    }
    
    this.updateActiveSection();
  }

  private updateActiveSection(): void {
    const offset = window.scrollY + 120;
    let current = this.links[0].href.slice(1);

    for (const link of this.links) {
      const id = link.href.slice(1);
      const element = document.getElementById(id);
      if (element && element.getBoundingClientRect().top + window.scrollY <= offset) {
        current = id;
      }
    }

    if (this.activeSection !== current) {
      this.activeSection = current;
      this.cdr.detectChanges(); // Forzamos la actualización de la clase activa
    }
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }
}