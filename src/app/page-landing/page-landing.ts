import { NgOptimizedImage } from "@angular/common";
import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
	imports: [NgOptimizedImage, RouterLink],
	selector: "page-landing",
	styleUrl: "./page-landing.css",
	templateUrl: "./page-landing.html",
})
export class pageLanding {}
