import { Injectable } from '@angular/core';
import { IHotel, IRooms, } from '../interface/IHotelList';

@Injectable({
  providedIn: 'root',
})
export class HotelService {

 public getHotelList(): IHotel[] {
    const hotels: IHotel[] = [
      { hotel_id: 'h001', name: '城市之光大飯店', price: 2800, imageUrl: 'assets/hotel-list/hotel1.png', rating: 4.5 ,location: '泰國',favorite:false,
        rooms: [
          {room_id: 201, name: '海景雙人房', imageUrl: 'assets/rooms/room_201.jpg', 
            plans: [
              {isSelected: false, plan_id: 20101, plan_name: '基本方案 (含早餐)', description: '包含每日雙人自助早餐。', final_price: 2000, },
              {isSelected: false, plan_id: 20102, plan_name: '一泊二食方案 (含早晚餐)', description: '包含每日雙人早餐及豐盛晚餐。', final_price: 3200, } ]},
          {room_id: 202, name: '豪華雙人房', imageUrl: 'assets/rooms/room_202.jpg', 
            plans: [
              {isSelected: false, plan_id: 20201, plan_name: '基本方案 (含早餐)', description: '包含每日雙人自助早餐。', final_price: 3000, },
              {isSelected: false, plan_id: 20202, plan_name: '一泊二食方案 (含早晚餐)', description: '包含每日雙人早餐及豐盛晚餐。', final_price: 4200, }
          ]},
        ]},
      { hotel_id: 'h002', name: '海灣度假村', price: 5500, imageUrl: 'assets/hotel-list/hotel2.png', rating: 4.8 , location: '泰國',favorite:true,
        rooms: []},
      { hotel_id: 'h003', name: '商務精英旅館', price: 1999, imageUrl: 'assets/hotel-list/hotel3.png', rating: 4.2 , location: '泰國',favorite:false,
        rooms: []},

      { hotel_id: 'h004', name: '古典藝術酒店', price: 3200, imageUrl: 'assets/hotel-list/hotel4.png', rating: 4.6 , location: '泰國',favorite:false,
        rooms: []},
    ]; 
    return hotels;
 };
 public getTargethotel(hotel_id:string): IHotel {
    const target = this.getHotelList().find(item => item.hotel_id === hotel_id)
    if (target) {
      return target;
    }
    return null as any;
 };
 public getTargethotelRoom(hotel_id:string): IRooms[] {
    const target = this.getTargethotel(hotel_id)
    if (target) {
      return target.rooms;
    }
    return [];
 };
}
