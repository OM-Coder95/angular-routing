import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { HomeComponent } from "../components/home/home.component";
import { UsersComponent } from "../components/users/users.component";
import { ProductsComponent } from "../components/products/products.component";
import { FairsComponent } from "../components/fairs/fairs.component";

const routes: Routes = [
    {
        path: 'home',
        component: HomeComponent
    },
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'users',
        component: UsersComponent
    },
    {
        path: 'products',
        component: ProductsComponent
    },
    {
        path: "fairs",
        component: FairsComponent
    },
    {
        path: "**",
        redirectTo: 'home'
    }
]

@NgModule({
    // imports: [RouterModule.forRoot(routes)],
    // exports: [RouterModule]
})

export class AppRoutingModule {

}