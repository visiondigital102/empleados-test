import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing-module';
import { App } from '../app';
import { EmpleadosComponent } from './components/empleados/empleados';

@NgModule({
  declarations: [
    App,
    EmpleadosComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
   HttpClientModule 
  ],
  providers: [],
  bootstrap: [App]
})
export class AppModule { }
