import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { ProgressBarComponent } from '../component/progress bar/progressBar.component';

@NgModule({
  imports: [BrowserModule, FormsModule],
  declarations: [AppComponent, ProgressBarComponent],
  bootstrap: [AppComponent],
})
export class AppModule {}
