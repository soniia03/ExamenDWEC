import { Routes } from '@angular/router';
import { Home } from '../componentes/home/home';
import { PersonajeDetallesComponent } from './componentes/personaje-detalles-component/personaje-detalles-component';
import { PersonajesComponent } from './componentes/personajes-component/personajes-component';
import { HomeComponents } from './componentes/home-components/home-components';
import { Footer } from '../componentes/footer/footer';
import { NavbarComponent } from '../componentes/navbar/navbar';
import { HomeComponent } from '../componentes/home-components/home-components';

export const routes: Routes = [

    { path: '', redirectTo: '/home', pathMatch: 'full' }, 
    { path: 'personaje-detalles', component: PersonajeDetallesComponent },
    { path: 'personajes-component', component: PersonajesComponent },
    { path: 'footer', component: Footer },
    { path: 'navbar', component: NavbarComponent },
    { path: 'home', component: HomeComponent }
];
