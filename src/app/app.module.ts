import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SideBarComponent } from './flow-sight/side-bar/side-bar.component';
import { FlowCanvasComponent } from './flow-sight/flow-canvas/flow-canvas.component';
import { FlowSightComponent } from './flow-sight/flow-sight.component';
import { DragDropModule } from '@angular/cdk/drag-drop';

@NgModule({
  declarations: [
    AppComponent,
    SideBarComponent,
    FlowCanvasComponent,
    FlowSightComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    DragDropModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
