import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DragonballService } from '../../servicios/dragonball';
import { PersonajeInterface } from '../../common/PersonajeInterface';

@Component({
  selector: 'app-detalle-personaje',
  imports: [RouterLink],
templateUrl:'./personaje-detalles-component.html',
styleUrl:'./personaje-detalles-component.css'
})
export class DetallePersonajeComponent implements OnInit {
  personaje?: PersonajeInterface;

  constructor(
    private route: ActivatedRoute,
    private apiService: DragonballService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadPersonaje(parseInt(id));
    }
  }

  loadPersonaje(id: number): void {
    this.apiService.getCharacter(id).subscribe({
      next: (data) => {
        this.personaje = data;
      },
      error: (error) => {
        console.error('Error al cargar el personaje:', error);
      }
    });
  }
}