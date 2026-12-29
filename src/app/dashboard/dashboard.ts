import { NgOptimizedImage } from "@angular/common";
import { Component } from "@angular/core";

@Component({
	imports: [NgOptimizedImage],
	selector: "app-dashboard",
	styleUrl: "./dashboard.css",
	templateUrl: "./dashboard.html",
})
export class Dashboard {
	public temMap: boolean = true;
	public temTimeGraph: boolean = false;
}
