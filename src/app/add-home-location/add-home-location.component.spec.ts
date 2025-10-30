import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddHomeLocationComponent } from './add-home-location.component';

describe('AddHomeLocationComponent', () => {
  let component: AddHomeLocationComponent;
  let fixture: ComponentFixture<AddHomeLocationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddHomeLocationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddHomeLocationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
