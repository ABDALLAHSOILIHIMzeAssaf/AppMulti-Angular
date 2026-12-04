import { Routes } from '@angular/router';
import { PageTableMult } from './page-table-mult/page-table-mult'; // (1) Import du composant.
export const routes: Routes = [
  { path: 'table-multiplication', component: PageTableMult }, // (2) Route à rajouter pour accéder au composant.
];
