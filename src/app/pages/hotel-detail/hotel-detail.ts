import { Component, OnDestroy, OnInit , inject} from '@angular/core'; // 1. 導入 OnInit 生命週期鉤子
import { HotelService } from '../../service/hotelService';
import { IHotel, IRooms, IPlan} from '../../interface/IHotelList';
import { ActivatedRoute, Router } from '@angular/router';


// 定義：被選擇的方案
interface SelectionResult {
    roomId: number;
    plan: IPlan;
    quantity: number; 
}

@Component({
  selector: 'app-hotel-detail',
  standalone: false,
  templateUrl: './hotel-detail.html',
  styleUrl: './hotel-detail.scss',
})


export class HotelDetail implements OnInit, OnDestroy { 
  private HotelService = inject(HotelService); //載入HotelService
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  hotelId: string | null = null;
  targetHotel: IHotel | null = null;
  rooms: IRooms[] = [];
  cart: SelectionResult[] = [];

  cartList: SelectionResult[] = [];
  
  constructor() {}

  ngOnInit(): void {
    // 呼叫獲取資料的函式
    this.getHotelDetails(); 
    this.getLocalStorage()
  }
  getHotelDetails(): void {
    this.hotelId = this.route.snapshot.paramMap.get('id'); // 路由參數中獲取 'id' 

    if (this.hotelId) {
      this.targetHotel = this.HotelService.getTargethotel(this.hotelId);      
      this.rooms = this.HotelService.getTargethotelRoom(this.hotelId);
      
      console.log('當前飯店 ID:', this.hotelId);
      console.log('飯店詳情:', this.targetHotel);
    } else {
      console.error('錯誤：未在路由中找到 hotel ID 參數！');
    }
  }

  handlePlanSelection(result: SelectionResult): void {
        console.log('--- 收到用戶選擇 ---');
        console.log(`已選擇房型 ID: ${result.roomId}`);
        console.log(`已選擇方案: ${result.plan.plan_name}，價格: ${result.plan.final_price}`);
        console.log(`數量: ${result.quantity}`);

        // TODO: 這裡就是將選中的房型和方案加入購物車的邏輯
        this.cart.push(result)
        console.log(this.cart)

        this.saveToLoaclStorage()
        // this.getLocalStorage()
  }

  saveToLoaclStorage(){
    localStorage.setItem('cartList', JSON.stringify(this.cart))
  }

  getLocalStorage(){
    console.log(
              localStorage.getItem('cartList')

        )
    const cartList = localStorage.getItem('cartList');
    if (cartList) {
      this.cartList = JSON.parse(cartList);
      console.log(this.cartList)
    }

  }

  ngOnDestroy(): void {
    console.log('ngOnDestroy')
  }


}
