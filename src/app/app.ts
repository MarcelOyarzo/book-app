import { Component, HostListener } from '@angular/core';  // ← lägg till HostListener
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { NgClass, NgIf } from '@angular/common';
import { Auth } from './services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgClass, NgIf],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  isDark = false;
  menuOpen = false;

  constructor(private auth: Auth, private router: Router) {
    this.isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    this.applyTheme();
  }

 @HostListener('window:resize')
onResize() {
  if (window.innerWidth > 640) {
    this.menuOpen = false;
  }
}


  isLoggedIn(): boolean {
    return this.auth.isLoggedIn();
  }

  toggleTheme() {
    this.isDark = !this.isDark;
    this.applyTheme();
  }

  private applyTheme() {
    const html = document.documentElement;
    html.setAttribute('data-theme', this.isDark ? 'dark' : 'light');
    html.style.colorScheme = this.isDark ? 'dark' : 'light';
  }

  logout() {
    this.auth.logout();
    this.menuOpen = false;
    this.router.navigate(['/']);
  }
}