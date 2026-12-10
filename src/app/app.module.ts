import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { HomeComponent } from './shared/components/home/home.component';
import { ProductsComponent } from './shared/components/products/products.component';
import { UsersComponent } from './shared/components/users/users.component';
import { FairsComponent } from './shared/components/fairs/fairs.component';
import { AppRoutingModule } from './shared/routing/app-routing.module';
import { NavbarComponent } from './shared/components/navbar/navbar.component';

import { Navbar2Component } from './shared/components/studentManagementSystem/navbar2/navbar2.component';
import { DashboardComponent } from './shared/components/studentManagementSystem/dashboard/dashboard.component';
import { StudentsComponent } from './shared/components/studentManagementSystem/students/students.component';
import { TeachersComponent } from './shared/components/studentManagementSystem/teachers/teachers.component';
import { CoursesComponent } from './shared/components/studentManagementSystem/courses/courses.component';
import { StudentDetailsComponent } from './shared/components/studentManagementSystem/student-details/student-details.component';
import { PageNotFoundComponent } from './shared/components/studentManagementSystem/page-not-found/page-not-found.component';
import { StudentListsComponent } from './shared/components/studentManagementSystem/student-lists/student-lists.component';
import { StudentRoutingModule } from './shared/routing/student-routing.module';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    ProductsComponent,
    UsersComponent,
    FairsComponent,
    NavbarComponent,
    Navbar2Component,
    DashboardComponent,
    StudentsComponent,
    TeachersComponent,
    CoursesComponent,
    StudentDetailsComponent,
    PageNotFoundComponent,
    StudentListsComponent
  ],
  imports: [
    BrowserModule,
    // AppRoutingModule,
    StudentRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
