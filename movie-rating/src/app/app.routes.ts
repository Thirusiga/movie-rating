import { Routes } from '@angular/router';
import { moviesRoutes } from './movies/movies.routes';

export const routes: Routes = [
    ...moviesRoutes, 
    {path: '', redirectTo: 'movies', pathMatch: 'full'},
];
