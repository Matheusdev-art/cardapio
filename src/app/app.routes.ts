import { Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { ContatoComponent } from './contato.component';

export const routes: Routes = [
	{ path: '', component: HomeComponent },
	{ path: 'contato', component: ContatoComponent },
	{ path: '**', redirectTo: '' },
];
