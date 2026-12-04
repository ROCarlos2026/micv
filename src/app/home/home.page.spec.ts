import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { IonContent, IonIcon, provideIonicAngular } from '@ionic/angular';
import { provideRouter } from '@angular/router';

import { HomePage } from './home.page';

describe('HomePage', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HomePage],
      imports: [IonContent, IonIcon],
      providers: [provideIonicAngular(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render all education cards in a navigable carousel', () => {
    const carousel = fixture.debugElement.query(By.css('.education-cards'));
    const slides = carousel.queryAll(By.css('[aria-roledescription="slide"]'));
    const buttons = fixture.debugElement.queryAll(By.css('.education-carousel-button'));

    expect(slides.length).toBe(3);
    expect(buttons.length).toBe(2);
    expect(buttons[0].nativeElement.disabled).toBeTrue();
    expect(buttons[1].nativeElement.disabled).toBeFalse();
  });
});
