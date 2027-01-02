import {Component, signal} from '@angular/core';
import {RouterOutlet, RouterLink} from '@angular/router';

@Component({
  imports: [
    RouterOutlet,
    RouterLink
  ],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
  standalone: true, //added after install
})
export class App {

  protected readonly title = signal('angular22-gtfoto');

}
