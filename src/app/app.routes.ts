import { Routes } from "@angular/router";
import { pageLanding } from "./page-landing/page-landing";
import { pageDashboard } from "./page-dashboard/page-dashboard";
import { PageCredits } from "./page-credits/page-credits";
import { pageNotFound } from "./page-not-found/page-not-found";

export const routes: Routes = [
	{ path: "", redirectTo: "landing", pathMatch: "full" },
	{ path: "landing", component: pageLanding },
	{ path: "dashboard", component: pageDashboard },
	{ path: "credits", component: PageCredits },
	{ path: "**", component: pageNotFound },
];
