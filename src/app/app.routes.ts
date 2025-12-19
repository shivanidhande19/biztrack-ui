import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
  // ✅ Default route (Home page with Add Transaction form)
  { path: '', component: HomeComponent },

  // ✅ Dashboard
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },

  // ✅ Cakes
  {
    path: 'cakes',
    loadComponent: () =>
      import('./pages/cakes/cakes.component').then(m => m.CakesComponent)
  },

  // ✅ Reels
  {
    path: 'reels',
    loadComponent: () =>
      import('./pages/reels/reels.component').then(m => m.ReelsComponent)
  },

  // ✅ Wildcard route — if path doesn’t exist, redirect to home
  { path: '**', redirectTo: '', pathMatch: 'full' }
];
