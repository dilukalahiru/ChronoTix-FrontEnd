import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SystemLogButtonComponent } from './system-log-button.component';

describe('SystemLogButtonComponent', () => {
  let component: SystemLogButtonComponent;
  let fixture: ComponentFixture<SystemLogButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SystemLogButtonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SystemLogButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
