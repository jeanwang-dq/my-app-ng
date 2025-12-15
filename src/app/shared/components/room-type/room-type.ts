// src/app/features/hotel/room-type/room-type.component.ts

import { Component, Input, Output, EventEmitter, input } from '@angular/core'; 
import { IRooms, IPlan } from '../../../interface/IHotelList'; 
import { PlanOption } from '../plan-option/plan-option'; 

// 定義一個介面來傳遞選擇結果
interface SelectionResult {
    roomId: number;
    plan: IPlan;
    quantity: number; // 假設方案選擇也包含數量
}

@Component({
  selector: 'app-room-type',
  templateUrl: './room-type.html',
  styleUrls: ['./room-type.scss'], 
  standalone: false, 
})
export class RoomType {
  
  // @Input() roomData!: IRooms; 
  // @Input() isSelected: boolean = false;
  
  // 使用 input()函數
  roomData = input<IRooms>({} as any);
  // 使用 @Output
  @Output() planSelected = new EventEmitter<SelectionResult>(); // ✨ 定義輸出事件

  constructor() { }

  // 接收來自 PlanOptionComponent 的事件，並重新發送給父元件 (HotelDetailComponent)
  handlePlanSelection(event: SelectionResult): void {
    this.planSelected.emit(event);
  }
}