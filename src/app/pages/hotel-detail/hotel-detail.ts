import { Component, Inject, OnDestroy, OnInit, PLATFORM_ID, inject, signal } from '@angular/core';
import { HotelService } from '../../service/hotelService';
import { IHotel, IRooms, IPlan, CartItem, CartListResult } from '../../interface/IHotelList';
import { ActivatedRoute, Router } from '@angular/router';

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
  targetHotel = signal<IHotel>({} as any);
  cart: CartItem[] = [];
  cartList: CartItem[] = [];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {
    this.getHotelDetails(); // 呼叫獲取資料的函式
    // this.getLocalStorage()
  }

  // getHotelDetails
  getHotelDetails(): void {
    this.hotelId = this.route.snapshot.paramMap.get('id'); // 路由參數中獲取 'id'

    if (this.hotelId) {
      this.targetHotel.set(this.HotelService.getTargethotel(this.hotelId));

      console.log('當前飯店 ID:', this.hotelId);
      console.log('飯店詳情:', this.targetHotel);
    } else {
      console.error('錯誤：未在路由中找到 hotel ID 參數！');
    }
  }

  // 選擇的plan 加個購物車
  handlePlanSelection(result: { roomId: number; plan: IPlan; quantity: number }): void {
    const selectedRoom = this.targetHotel().rooms.find((r) => r.room_id === result.roomId);

    if (!selectedRoom) {
      console.error('錯誤：找不到對應的房型資料');
      return;
    }

    const newCartItem: CartItem = {
      roomId: result.roomId,
      roomName: selectedRoom.name, // 補齊房型名稱
      planId: result.plan.plan_id,
      planName: result.plan.plan_name, // 補齊方案名稱
      price: result.plan.final_price, // 補齊單價
      quantity: result.quantity,
    };
    this.updateTargetHotelPlanSelect(result.roomId, result.plan.plan_id, true);
    console.log(this.targetHotel().rooms);

    this.cart.push(newCartItem);
    this.cart = [...this.cart]; // 確保 Angular 檢測到變更

    console.log('--- 收到用戶選擇，已新增至購物車 ---', newCartItem);
    this.saveToLoaclStorage();
  }

  // 使用update 讓 房型選擇btn 與 購物車list 資料連動
  updateTargetHotelPlanSelect(roomId: number, planId: number, isSelected: boolean) {
    this.targetHotel.update((hotel) => ({
      ...hotel,
      rooms: hotel.rooms.map((room) => {
        if (room.room_id === roomId) {
          console.log('room');
          return {
            ...room,
            plans: room.plans.map((plan) => {
              if (plan.plan_id === planId) {
                console.log('plan');
                return {
                  ...plan,
                  isSelected: isSelected,
                };
              }
              return plan;
            }),
          };
        }
        return room;
      }),
    }));
  }

  // 儲存至LoaclStorage
  saveToLoaclStorage() {
    localStorage.setItem('cartList', JSON.stringify(this.cart));
  }

  // 處理移除項目事件
  handleRemoveItem(result: CartListResult): void {
    // 從購物車移除項目 有要更新房型選擇btn
    this.updateTargetHotelPlanSelect(result.cartList.roomId, result.cartList.planId, false);
    if (result.index > -1) {
      this.cart.splice(result.index, 1);
      // 觸發變更檢測，更新購物車視覺
      this.cart = [...this.cart]; // 透過建立新陣列確保 Angular 檢測到變更
      this.saveToLoaclStorage(); // 移除後，更新 localStorage
      console.log(`項目 ${result.index} 已移除，購物車已更新。`);
    }
  }

  // 處理結帳事件
  handleCheckout(): void {
    // 1. 在結帳前執行一次最終的儲存
    this.saveToLoaclStorage();

    // 2. 導航到結帳頁面 (這裡假設導航邏輯)
    console.log('購物車內容已存入 localStorage，準備前往結帳頁面。');
    this.router.navigate(['/checkout']);
  }

  ngOnDestroy(): void {
    console.log('ngOnDestroy');
  }
}
