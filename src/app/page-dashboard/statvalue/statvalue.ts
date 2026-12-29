import { Component, computed, input } from "@angular/core";
import { getUnitText, StatUnits } from "../../units";

@Component({
	imports: [],
	selector: "app-statvalue",
	styleUrl: "./statvalue.css",
	templateUrl: "./statvalue.html",
})
export class Statvalue {
	public title = input.required<string>();

	public unit = input.required<StatUnits>();
	public value = input.required<number>();
	public change = input<number>(0);

	private unitText = computed(() => getUnitText(this.unit()));
	private arrow = computed(() => (this.change() >= 0 ? '↑' : '↓'));
	private absChange = computed(() => Math.abs(this.change()));
}
