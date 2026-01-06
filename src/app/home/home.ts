import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  title = 'Research Conference';
  subtitle = 'Join our online events this 2026!';
  locations = [
    { country: 'Philippines', capital: 'Manila', img: 'assets/manila.jpg' },
    { country: 'South Korea', capital: 'Seoul', img: 'assets/seoul.jpg' },
    { country: 'Japan', capital: 'Tokyo', img: 'assets/tokyo.jpg' },
    { country: 'Germany', capital: 'Berlin', img: 'assets/berlin.jpg' }
  ];
}
