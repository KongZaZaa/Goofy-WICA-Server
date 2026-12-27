
import { Header } from './header/header';
import { Footer } from './footer/footer';
, Footerimport { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';
import { Header } from './header/header';
import { Footer } from './footer/footer';
@Component({
  imports: [RouterOutlet, Header, NgOptimizedImage, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Wica-Website');
}ected readonly title = signal('Wica-Website');
}
