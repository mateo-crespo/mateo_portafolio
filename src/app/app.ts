import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { About } from './pages/about/about';
import { Home } from './pages/home/home';
import { Projecs } from './pages/projecs/projecs';
import { Skills } from './pages/skills/skills';
import { Contac } from './pages/contac/contac';
import { Formulario } from './pages/formulario/formulario';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, About, Home, Projecs, Skills, Contac, Formulario],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portafolio_mateo_crespo');
}