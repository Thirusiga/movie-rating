import { inject, Injectable } from '@angular/core';
import { Movie } from './movie';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/types/http';

@Injectable({
  providedIn: 'root'
})
export class MovieStore {
    
    #http = inject(HttpClient);
    #apiUrl = 'http://localhost:3000';

    getAll(): Observable<Movie[]> {
        return this.#http.get<Movie[]>(this.#apiUrl + '/movies');
}

delete(id: number): Observable<unknown> {
    return this.#http.delete<unknown>(this.#apiUrl + `/movies/` + id);
    }
}

