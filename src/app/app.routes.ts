import { Routes } from '@angular/router';
import { Landing } from './landing/landing';
import { Dashboard } from './dashboard/dashboard';

export const routes: Routes = [
	{ path: "", redirectTo: "landing", pathMatch: "full"},
	{ path: "landing", component: Landing},
	{ path: "dashboard", component: Dashboard},
];
