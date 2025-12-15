// src/app/shared/components/cart-list/cart-list.ts

import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule, NgFor, CurrencyPipe } from '@angular/common';
import { CartItem, CartListResult } from '../../../interface/IHotelList';

@Component({
  selector: 'app-cart-list',
  standalone: false, // 假設您使用獨立元件
  templateUrl: './cart-list.html',
  styleUrls: ['./cart-list.scss'],
  // imports: [CommonModule, NgFor, CurrencyPipe], // 導入 CommonModule 和 CurrencyPipe
})
export class CartList implements OnInit {
  // 接收來自 HotelDetail 的購物車列表
  @Input() cartItems: CartItem[] = [];

  // ✨ 發出移除事件給 HotelDetail 處理
  @Output() remove = new EventEmitter<CartListResult>();

  // ✨ 發出結帳事件
  @Output() checkout = new EventEmitter<void>();

  totalAmount: number = 0;

  ngOnInit(): void {
    // 初始化時計算總金額
    this.calculateTotal();
  }

  // 監聽輸入屬性變化來重新計算總金額 (在 Angular 中更推薦使用 Setter 或 RxJS)
  ngOnChanges(): void {
    this.calculateTotal();
  }

  calculateTotal(): void {
    this.totalAmount = this.cartItems.reduce((sum, item) => {
      // 確保 price 和 quantity 是數字
      return sum + item.price * item.quantity;
    }, 0);
  }

  removeItem(cartList: CartItem, index: number): void {
    // 發出事件，通知父元件 (HotelDetail) 移除此項目
    this.remove.emit({
      cartList: cartList,
      index: index,
    });
  }

  goToCheckout(): void {
    // 發出事件，通知父元件 (HotelDetail) 執行結帳前的儲存操作
    this.checkout.emit();
  }
}
