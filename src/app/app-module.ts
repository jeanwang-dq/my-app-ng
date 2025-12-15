import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './home/home';
import { HotelList } from './pages/hotel-list/hotel-list';
import { HotelDetail } from './pages/hotel-detail/hotel-detail';
import { Checkout } from './pages/checkout/checkout';

import { SharedModule } from './shared/shared-module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { OrderSuccess } from './pages/order-success/order-success'; // ✨ 確保有導入


@NgModule({
  declarations: [
    App,
    Home,
    HotelList,
    HotelDetail,
    Checkout,
    OrderSuccess,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [App]
})
export class AppModule { }
