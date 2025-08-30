import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductDetailComponent } from './components/product-detail/product-detail.component';
import { CartComponent } from './components/cart/cart.component';
import { PageNotFoundComponent } from './components/page-not-found/page-not-found.component';
import { UserComponent } from './user/user.component';
import { ContactComponent } from './contact/contact.component';
import { RxjssComponent } from './rxjss/rxjss.component';
import { SubComponent } from './sub/sub.component';
import { NotificationComponent } from './notification/notification.component';
import { TodoformComponent } from './todoform/todoform.component';
import { ReactiveformsComponent } from './reactiveforms/reactiveforms.component';
import { CurdComponent } from './curd/curd.component';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'users', component: UserComponent },
  { path: 'user/:id', component: UserComponent },
  { path: 'products', component: ProductListComponent },
  // { path: 'products/:id', component: ProductDetailComponent },
    { path: 'rxjs', component: RxjssComponent },
     { path: 'subject', component: SubComponent },
      { path: 'todoform', component:TodoformComponent},
  { path: 'cart', component: CartComponent },
  {path:'notifi',component:NotificationComponent},
  { path: 'contcat', component: ContactComponent },
  {path:'reactive',component:ReactiveformsComponent},
    {path:'curd',component:CurdComponent},
  { path: '**', component: PageNotFoundComponent }
  


];



@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
