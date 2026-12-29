import { ComponentFixture, TestBed } from "@angular/core/testing";
import { Statvalue } from "./statvalue";

describe("Statvalue", () => {
	let component: Statvalue;
	let fixture: ComponentFixture<Statvalue>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [Statvalue],
		}).compileComponents();

		fixture = TestBed.createComponent(Statvalue);
		component = fixture.componentInstance;
		await fixture.whenStable();
	});

	it("should create", () => {
		expect(component).toBeTruthy();
	});
});
