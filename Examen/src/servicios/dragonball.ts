import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PersonajeInterface } from '../common/PersonajeInterface';

@Injectable({
    providedIn: 'root'
})
export class DragonballService {
    private baseURL = "https://dragonball-api.com/api/characters";
    
    constructor(private http: HttpClient) { }

    getCharacters(): Observable<PersonajeInterface> { 
        return this.http.get<PersonajeInterface>(this.baseURL);
    }

    getCharacter(id: number): Observable<PersonajeInterface> { 
        return this.http.get<PersonajeInterface>(`${this.baseURL}/${id}`);
    }
}