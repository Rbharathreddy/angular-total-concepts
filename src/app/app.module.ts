import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { UsersService } from './services/users.service';
import{ HttpClientModule} from '@angular/common/http';
import { HomeComponent } from './components/home/home.component';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductDetailComponent } from './components/product-detail/product-detail.component';
import { CartComponent } from './components/cart/cart.component';
import { PageNotFoundComponent } from './components/page-not-found/page-not-found.component';
import { UserComponent } from './user/user.component';
import { ContactComponent } from './contact/contact.component';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { RxjssComponent } from './rxjss/rxjss.component';
import { SubComponent } from './sub/sub.component';
import { NotificationComponent } from './notification/notification.component'; // <-- Required
import { SubService } from './sub.service';
import { TodoformComponent } from './todoform/todoform.component';
import { ReactiveformsComponent } from './reactiveforms/reactiveforms.component';
import { CurdComponent } from './curd/curd.component';

// import { RouterModule } from '@angular/router';
@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    ProductListComponent,
    ProductDetailComponent,
    CartComponent,
    PageNotFoundComponent,
    UserComponent,
    ContactComponent,
    RxjssComponent,
    SubComponent,
    NotificationComponent,
    TodoformComponent,
    ReactiveformsComponent,
    CurdComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
     ReactiveFormsModule,
     FormsModule
    // RouterModule
  ],
  // /subservice inject step 2
  providers: [UsersService,SubService],
  bootstrap: [AppComponent]
})
export class AppModule { }
