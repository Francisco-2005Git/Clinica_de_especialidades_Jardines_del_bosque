import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Banner } from './components/banner/banner';
import { Barnav } from './components/barnav/barnav';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Banner, Barnav, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}