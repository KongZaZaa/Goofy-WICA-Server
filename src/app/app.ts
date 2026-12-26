import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';

@Component({
  imports: [NgOptimizedImage],
  selector: "logo",
  standalone: true,
  template: `<img ngSrc="images/logo.png" alt="dsadasdas" width="500" height="500"/>`,
})
export class logo {}

@Component({
  imports: [RouterOutlet, logo],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Wica-Website');
}
