import { ComponentFixture, TestBed } from "@angular/core/testing";
import { pageDashboard } from "./page-dashboard";

describe("pageDashboard", () => {
	let component: pageDashboard;
	let fixture: ComponentFixture<pageDashboard>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [pageDashboard],
		}).compileComponents();

		fixture = TestBed.createComponent(pageDashboard);
		component = fixture.componentInstance;
		await fixture.whenStable();
	});

	it("should create", () => {
		expect(component).toBeTruthy();
	});
});