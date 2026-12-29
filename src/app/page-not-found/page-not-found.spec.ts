import { ComponentFixture, TestBed } from "@angular/core/testing";
import { pageNotFound } from "./page-not-found";

describe("pageNotFound", () => {
	let component: pageNotFound;
	let fixture: ComponentFixture<pageNotFound>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [pageNotFound],
		}).compileComponents();

		fixture = TestBed.createComponent(pageNotFound);
		component = fixture.componentInstance;
		await fixture.whenStable();
	});

	it("should create", () => {
		expect(component).toBeTruthy();
	});
});