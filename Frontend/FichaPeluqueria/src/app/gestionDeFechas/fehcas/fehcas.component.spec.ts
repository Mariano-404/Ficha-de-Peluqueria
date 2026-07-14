import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FehcasComponent } from './fehcas.component';

describe('FehcasComponent', () => {
  let component: FehcasComponent;
  let fixture: ComponentFixture<FehcasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FehcasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FehcasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
