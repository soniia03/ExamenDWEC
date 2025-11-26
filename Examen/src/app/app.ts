import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from "../componentes/navbar/navbar";
import { Footer } from "../componentes/footer/footer";
import { Home } from "../componentes/home/home";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, Footer, Home],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Examen');
}
