import { ComponentFixture, TestBed } from "@angular/core/testing";
import { PageCredits } from "./page-credits";

describe("PageCredits", () => {
	let component: PageCredits;
	let fixture: ComponentFixture<PageCredits>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [PageCredits],
		}).compileComponents();

		fixture = TestBed.createComponent(PageCredits);
		component = fixture.componentInstance;
		await fixture.whenStable();
	});

	it("should create", () => {
		expect(component).toBeTruthy();
	});
});
