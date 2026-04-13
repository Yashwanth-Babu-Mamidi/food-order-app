import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { HomeComponent } from './home/home.component';
import { FoodPageComponent } from './food-page/food-page.component';
import { CartPageComponent } from './cart-page/cart-page.component';
import { FoodItemComponent } from './food-item/food-item.component';
import { AppRoutingModule } from './app-routing.module';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    HomeComponent,
    FoodPageComponent,
    CartPageComponent,
    FoodItemComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,      // ✅ fixes ngModel
    AppRoutingModule, // ✅ routing config
    RouterModule      // ✅ fixes routerLink + router-outlet
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }