import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { HomeComponent } from './pages/home/home';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    title: 'dashboard',
    component: DashboardComponent,
  },
  {
    path: 'home',
    title: 'home',
    component: HomeComponent,
  },
];
