import { Routes } from '@angular/router';
import { authGuard } from '../app/guard/auth.guard';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Tutors } from './pages/tutors/tutors';
import { Pets } from './pages/pets/pets';
import { Appointments } from './pages/appointments/appointments';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'cadastro', component: Register },
  { path: 'tutores', component: Tutors, canActivate: [authGuard] },
  { path: 'pets', component: Pets, canActivate: [authGuard] },
  { path: 'consultas', component: Appointments, canActivate: [authGuard] },
  { path: '', pathMatch: 'full', redirectTo: 'consultas' },
  { path: '**', redirectTo: 'consultas' },
];