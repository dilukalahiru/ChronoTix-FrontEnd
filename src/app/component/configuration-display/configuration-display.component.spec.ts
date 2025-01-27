import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConfigurationDisplayComponent } from './configuration-display.component';

describe('ConfigurationDisplayComponent', () => {
  let component: ConfigurationDisplayComponent;
  let fixture: ComponentFixture<ConfigurationDisplayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfigurationDisplayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfigurationDisplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
