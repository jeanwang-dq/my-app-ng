import { Component, OnDestroy, OnInit , inject} from '@angular/core'; // 1. 導入 OnInit 生命週期鉤子
import { HotelService } from '../../service/hotelService';
import { IHotel, IRooms } from '../../interface/IHotelList';
import { ActivatedRoute, Router } from '@angular/router';


@Component({
  selector: 'app-room-list',
  standalone: false,
  templateUrl: './room-list.html',
  styleUrl: './room-list.scss',
})

export class RoomList implements OnInit, OnDestroy { 
  private HotelService = inject(HotelService); //載入HotelService
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  hotelId: string | null = null;
  targetHotel: IHotel | null = null;
  rooms: IRooms[] = [];
  
  constructor() {}

  ngOnInit(): void {
    // 呼叫獲取資料的函式
    this.getHotelDetails(); 
  }
  getHotelDetails(): void {
    // 1. 從路由參數中獲取 'id' (在路由配置中定義為 :id)
    this.hotelId = this.route.snapshot.paramMap.get('id'); //使用快照

    if (this.hotelId) {
      // 2. 根據 hotelId 呼叫服務獲取飯店詳情
      this.targetHotel = this.HotelService.getTargethotel(this.hotelId);
      
      // 3. 根據 hotelId 呼叫服務獲取房間列表
      this.rooms = this.HotelService.getTargethotelRoom(this.hotelId);
      
      // 進行日誌輸出以確認是否成功獲取
      console.log('當前飯店 ID:', this.hotelId);
      console.log('飯店詳情:', this.targetHotel);
    } else {
      console.error('錯誤：未在路由中找到 hotel ID 參數！');
    }
  }
  ngOnDestroy(): void {
    console.log('ngOnDestroy')
  }

}
