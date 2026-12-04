import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './component/header/header'; // (1) Ajout de l'import de Header.

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header], // (2) Ajouter la classe Header à la liste desimports.
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('table-mult-app');
}
