import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-directives',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './directives.html',
  styleUrl: './directives.css',
})
export class Directives {
  partners = [
  { name: 'Microsoft', rating: 'Platinum', logo: 'assets/microsoft-logo.jpg' },
  { name: 'Riot Games', rating: 'Gold', logo: 'assets/Riot-Games-Logo.png' },
  { name: 'Philippine Airlines', rating: 'Silver', logo: 'assets/Philippine-Airlines-Logo.jpg' },
  { name: 'Google, Inc.', rating: 'Bronze', logo: 'assets/google.jpg' }
];
}

