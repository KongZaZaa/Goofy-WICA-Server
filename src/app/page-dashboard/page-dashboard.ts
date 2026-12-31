import { NgOptimizedImage } from "@angular/common";
import { Component } from "@angular/core";
import { StatUnits } from "../units";
import { Statvalue } from "./statvalue/statvalue";

@Component({
	imports: [NgOptimizedImage, Statvalue],
	selector: "page-dashboard",
	styleUrl: "./page-dashboard.css",
	templateUrl: "./page-dashboard.html",
})
export class pageDashboard {
	private StatUnits = StatUnits;
	public temMap: boolean = true;
	public temTimeGraph: boolean = false;
	public temLove: boolean = false;
}
