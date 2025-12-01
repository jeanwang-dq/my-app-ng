import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { HotelList } from './pages/hotel-list/hotel-list';
import { RoomList } from './pages/room-list/room-list';

const routes: Routes = [
   { path: '', redirectTo: '/home', pathMatch: 'full' }, 
  { path: 'home', component: Home },
  { path: 'hotels', component: HotelList },
  { path: 'room/:id', component: RoomList },
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
