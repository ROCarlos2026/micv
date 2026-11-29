import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonContent, IonIcon, provideIonicAngular } from '@ionic/angular';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { ExperienciaDetalleComponent } from './experiencia-detalle.component';

describe('ExperienciaDetalleComponent', () => {
  let component: ExperienciaDetalleComponent;
  let fixture: ComponentFixture<ExperienciaDetalleComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ExperienciaDetalleComponent ],
      imports: [IonContent, IonIcon],
      providers: [
        provideIonicAngular(),
        provideRouter([]),
        provideNoopAnimations(),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: { paramMap: convertToParamMap({ id: 'axa' }) },
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ExperienciaDetalleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
