import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LogDisplayComponentComponent } from './log-display-component.component';

describe('LogDisplayComponentComponent', () => {
  let component: LogDisplayComponentComponent;
  let fixture: ComponentFixture<LogDisplayComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LogDisplayComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LogDisplayComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
