import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlowSightComponent } from './flow-sight.component';

describe('FlowSightComponent', () => {
  let component: FlowSightComponent;
  let fixture: ComponentFixture<FlowSightComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FlowSightComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FlowSightComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
