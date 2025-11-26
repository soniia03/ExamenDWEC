import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OnInit } from '@angular/core';
import { DragonballService } from '../../servicios/dragonball';
import { PersonajeInterface } from '../../common/PersonajeInterface';


@Component({
    selector: 'app-personajes',
    imports: [RouterLink],
templateUrl: './personajes-component.html',
    styleUrl: './personajes-component.css',
})
export class Personajes implements OnInit {
    
    allPersonajes: PersonajeInterface[] = [];
    currentPage: string = '';
    nextPage: string = '';
    previousPage: string = '';

    constructor(private apiService: DragonballService) {}

    ngOnInit(): void {
        console.log('ngOnInit ejecutado - iniciando carga de personajes');
        this.loadPersonajes('https://dragonball-api.com/api/characters?limit=10');
    }

    loadPersonajes(url: string): void {
        console.log('loadPersonajes llamado - iniciando suscripción');
        this.apiService.getCharacters().subscribe({
            next: (data) => {
                console.log('Datos recibidos:', data);
                this.allPersonajes = data.items as unknown as PersonajeInterface[]; // Adaptar según la estructura real de la API
                this.currentPage = url;
                this.nextPage = data.links?.next || '';
                this.previousPage = data.links?.previous || '';
            },
            error: (error) => {
                console.error('Error al cargar los personajes:', error);
            },
            complete: () => {
                console.log('Los personajes se han cargado correctamente');
            }
        });
    }

    goNextPage(): void {
        if (this.nextPage) {
            this.loadPersonajes(this.nextPage);
        }
    }

    goPrevPage(): void {
        if (this.previousPage) {
            this.loadPersonajes(this.previousPage);
        }
    }
}