import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary px-3">
      <a class="navbar-brand fw-bold text-light" routerLink="/">💰 Shivash</a>
      <div class="navbar-nav">
        <a routerLink="/dashboard" routerLinkActive="active" class="nav-link">Dashboard</a>
        <a routerLink="/cakes" routerLinkActive="active" class="nav-link">Cakes</a>
        <a routerLink="/reels" routerLinkActive="active" class="nav-link">Reels</a>
      </div>
    </nav>
  `,
  styles: [`
    .nav-link.active {
      font-weight: 600;
      text-decoration: underline;
    }
  `]
})
export class NavbarComponent {}
