import { NgModule } from '@angular/core';
import { DashboardComponent } from './dashboard';
import { MatCardModule } from '@angular/material/card';

@NgModule({
  imports: [MatCardModule],
  declarations: [DashboardComponent],
  providers: [],
})
export class DashboardModule {}
