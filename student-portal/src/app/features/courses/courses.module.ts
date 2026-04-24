import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';         // needed for [(ngModel)]
import { RouterModule, Routes } from '@angular/router';
import { CoursesComponent } from './courses.component';
import { SharedModule } from '../../shared/shared.module'; // for FilterPipe

const routes: Routes = [
  { path: '', component: CoursesComponent }
];

@NgModule({
  declarations: [CoursesComponent],
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    RouterModule.forChild(routes)
  ]
})
export class CoursesModule { }
