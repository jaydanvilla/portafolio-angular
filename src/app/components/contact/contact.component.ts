import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
  standalone: false
})
export class ContactComponent {
  contactInfo = {
    github: 'https://github.com/jaydanvilla',
    linkedin: 'https://www.linkedin.com/in/jacob-villarreal-27b2b5294/',
    phone: 'Disponible bajo solicitud',
    location: 'Guayaquil, Ecuador'
  };

  // Método para copiar texto al portapapeles (opcional)
  copyToClipboard(text: string) {
    navigator.clipboard.writeText(text);
    alert('📋 Información copiada al portapapeles');
  }
}