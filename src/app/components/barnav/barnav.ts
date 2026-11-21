import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-barnav',
  imports: [RouterLink],
  templateUrl: './barnav.html',
  styleUrl: './barnav.css',
})
export class Barnav {
  menuAbierto = false;
  submenu: string | null = null;

  toggleMenu() {
    this.menuAbierto = !this.menuAbierto;
    if (!this.menuAbierto) this.submenu = null;
  }

  toggleSubmenu(nombre: string) {
    this.submenu = this.submenu === nombre ? null : nombre;
  }

  cerrarMenu() {
    this.menuAbierto = false;
    this.submenu = null;
  }
}