import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  message = ' ';
  showMessage() {
    this.message = "Thank you for inquiring our Conferences! Here's a 5% off code 1sadwa123. Enjoy!";
  }
}
