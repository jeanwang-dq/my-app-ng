import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FinalOrder } from '../../interface/IHotelList';

@Component({
  selector: 'app-order-success',
  standalone: false,
  templateUrl: './order-success.html',
  styleUrl: './order-success.scss',
})

export class OrderSuccess {
  orderFound: boolean = false;
  showDetails: boolean = false; // ✨ 控制詳情顯示的開關
  orderData : FinalOrder | null = null
  constructor(private route: ActivatedRoute, private router: Router) {}
  
  ngOnInit(): void {
    // 1. 從 localStorage 讀取完整的訂單資訊
    this.loadFinalOrder();
    
    // 2. 清除舊的購物車資料，避免再次進入詳情頁時誤讀
    localStorage.removeItem('cartList'); 
  }

  // 讀取 localStorage 最後訂單
  loadFinalOrder(): void {
    const orderString = localStorage.getItem('lastOrder');
    if (orderString) {
      try {
        // 從 JSON 字串解析回 order
        // const order = JSON.parse(orderString) as FinalOrder;
        const order: FinalOrder = JSON.parse(orderString);
        this.orderData = order;;
        this.orderFound = true;

        console.log('解析最終訂單成功')
      } catch (e) {
        console.error('解析最終訂單失敗', e);
      }
    } 
  }  

  // 點擊切換詳情顯示狀態
  toggleDetails(): void {
    this.showDetails = !this.showDetails;
  }
}
