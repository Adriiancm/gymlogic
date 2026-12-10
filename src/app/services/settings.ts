
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SettingsService {

  private darkMode: boolean = localStorage.getItem('darkMode') === null
    ? true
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
    document.body.classList.toggle('dark', this.darkMode);
  }
}
