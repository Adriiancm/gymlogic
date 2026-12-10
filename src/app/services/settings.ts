

import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SettingsService {

  private darkMode: boolean = localStorage.getItem('darkMode') === null
    ? window.matchMedia('(prefers-color-scheme: dark)').matches
    : localStorage.getItem('darkMode') === 'true';

  constructor() {
    this.aplicarTema();
  }

  isDarkMode(): boolean {
    return this.darkMode;
  }

  setDarkMode(enable: boolean): void {
    this.darkMode = enable;
    localStorage.setItem('darkMode', String(enable));
    this.aplicarTema();
  }

  toggleDarkMode(): void {
    this.setDarkMode(!this.darkMode);
  }

  private aplicarTema(): void {
    const preferenciaGuardada = localStorage.getItem('darkMode');

    document.body.classList.remove('dark', 'light');

    if (preferenciaGuardada !== null) {
      document.body.classList.add(this.darkMode ? 'dark' : 'light');
    }
  }
}
