import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { HotelList } from './pages/hotel-list/hotel-list';
import { HotelDetail } from './pages/hotel-detail/hotel-detail';

const routes: Routes = [
   { path: '', redirectTo: '/home', pathMatch: 'full' }, 
  { path: 'home', component: Home },
  { path: 'hotels', component: HotelList },
  { path: 'hotel/:id', component: HotelDetail },
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
