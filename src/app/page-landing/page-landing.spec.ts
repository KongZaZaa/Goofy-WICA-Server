import { ComponentFixture, TestBed } from "@angular/core/testing";
import { pageLanding } from "./page-landing";

describe("pageLanding", () => {
	let component: pageLanding;
	let fixture: ComponentFixture<pageLanding>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [pageLanding],
		}).compileComponents();

		fixture = TestBed.createComponent(pageLanding);
		component = fixture.componentInstance;
		await fixture.whenStable();
	});

	it("should create", () => {
		expect(component).toBeTruthy();
	});
});