import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RxjssComponent } from './rxjss.component';

describe('RxjssComponent', () => {
  let component: RxjssComponent;
  let fixture: ComponentFixture<RxjssComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RxjssComponent]
    });
    fixture = TestBed.createComponent(RxjssComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
