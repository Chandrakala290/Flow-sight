import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlowCanvasComponent } from './flow-canvas.component';

describe('FlowCanvasComponent', () => {
  let component: FlowCanvasComponent;
  let fixture: ComponentFixture<FlowCanvasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FlowCanvasComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FlowCanvasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
