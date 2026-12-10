import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { DashboardComponent } from "../components/studentManagementSystem/dashboard/dashboard.component";
import { StudentDetailsComponent } from "../components/studentManagementSystem/student-details/student-details.component";
import { StudentsComponent } from "../components/studentManagementSystem/students/students.component";
import { TeachersComponent } from "../components/studentManagementSystem/teachers/teachers.component";
import { CoursesComponent } from "../components/studentManagementSystem/courses/courses.component";
import { PageNotFoundComponent } from "../components/studentManagementSystem/page-not-found/page-not-found.component";
import { StudentListsComponent } from "../components/studentManagementSystem/student-lists/student-lists.component";

const routes2: Routes = [
    {
        path: 'dashboard',
        component: DashboardComponent
    },
    {
        path: '',
        redirectTo : "dashboard",
        pathMatch : "full"
    },
    {
        path: 'students',
        component: StudentsComponent,
        children: [
            {
                path: 'lists',
                component: StudentListsComponent
            },
            {
                path: 'details',
                component: StudentDetailsComponent
            }
        ]
    },

    {
        path: 'teachers',
        component: TeachersComponent
    },
    {
        path: 'courses',
        component: CoursesComponent
    },
    {
        path: '**',
        component: PageNotFoundComponent
    },
]

@NgModule({
    imports: [RouterModule.forRoot(routes2)],
    exports: [RouterModule]
})

export class StudentRoutingModule {

}