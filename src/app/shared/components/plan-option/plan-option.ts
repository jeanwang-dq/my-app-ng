// src/app/features/hotel/plan-option/plan-option.component.ts

import { Component, Input, Output, EventEmitter, OnInit, input } from '@angular/core'; // ✨ 匯入 Input, Output, EventEmitter, OnInit
import { IPlan } from '../../../interface/IHotelList'; 
import { FormsModule } from '@angular/forms'; // ✨ 匯入 FormsModule，用於 [(ngModel)]

// 假設定義一個介面來傳遞選擇結果
interface SelectionResult {
    roomId: number; // 從 RoomTypeComponent 傳入，用於標識是哪個房型的方案
    plan: IPlan;
    quantity: number;
}

@Component({
  selector: 'app-plan-option',
  templateUrl: './plan-option.html',
  styleUrls: ['./plan-option.scss'], // 使用 SCSS
  standalone: false, // 如果是 standalone component
})
export class PlanOption implements OnInit {

  planData = input<IPlan>({} as any);
  @Input() roomId!: number; // ✨ 接收房型 ID，以便在選擇時傳回給 HotelDetailComponent
  // @Input() isSelected:boolean = false; 
  @Output() planSelected = new EventEmitter<SelectionResult>();

  selectedQuantity: number = 1; // 用於綁定下拉選單的數量

  constructor() { }

  ngOnInit(): void {
      // 可以在這裡做一些初始化檢查
  }
// ✨ 新增狀態變數，預設為未選中
  // isSelected: boolean = false;

  // 用戶點擊「選擇」按鈕時觸發
  selectPlan(plan_id:number): void {
    // this.isSelected = true;
    console.log(`方案 ${this.planData().plan_name} (${this.planData().final_price}) 數量 ${this.selectedQuantity} 已選擇.`);
    
    // 發送事件給父元件
    this.planSelected.emit({
        roomId: this.roomId,
        plan: {
          ...this.planData(),
          isSelected: true
        },
        quantity: this.selectedQuantity
    });
  }

  cancelSelection(): void {
      // this.isSelected = false;
      this.selectedQuantity = 1;
      // TODO: 發送事件給父元件，通知購物車移除項目
  }
}