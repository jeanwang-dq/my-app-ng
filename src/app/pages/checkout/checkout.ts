// src/app/pages/checkout/checkout.ts

import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms'; // 導入表單相關
import { CartItem } from '../../interface/IHotelList';
import { last } from 'rxjs';


@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.html',
  styleUrls: ['./checkout.scss'],
  standalone: false,

})
export class Checkout implements OnInit { // ✨ 元件類別名稱為 Checkout
  private router = inject(Router);

  // 訂購人表單：使用!標記  為確定會在 ngOnInit 中初始化
  buyerForm!: FormGroup;
  
  cartItems: CartItem[] = [];
  totalAmount: number = 0;

  // 注入 FormBuilder 服務
  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    // 1. 讀取購物車資料
    this.loadCartFromLocalStorage();
    
    // 2. 初始化表單
    this.initBuyerForm();
  }

  // 讀取 localStorage 購物車資料
  loadCartFromLocalStorage(): void {
    const cartListString = localStorage.getItem('cartList');
    if (cartListString) {
      try {
        // 從 JSON 字串解析回 CartItem 陣列
        this.cartItems = JSON.parse(cartListString) as CartItem[];
        this.calculateTotal();
        console.log('結帳頁面：成功讀取購物車資料', this.cartItems);
      } catch (e) {
        console.error('解析 localStorage 中的購物車資料失敗', e);
        this.cartItems = [];
      }
    } else {
      console.log('localStorage 中沒有購物車資料');
    }
  }

  // 計算總金額
  calculateTotal(): void {
    this.totalAmount = this.cartItems.reduce((sum, item) => {
      return sum + (item.price * item.quantity); 
    }, 0);
  }

  // 初始化 Reactive Form 表單及驗證規則
  initBuyerForm(): void {
    this.buyerForm = this.fb.group({
      buyerName: ['', Validators.required],
      
      phoneNumber: ['', [
        Validators.required,
        Validators.pattern(/^09[0-9]{8}$/) //正則表達式驗證（例如：09 開頭的 10 位數字）
      ]],
      
      email: ['', [
        Validators.required,
        Validators.email //Angular 內建 Email 格式驗證
      ]]
    });
  }


 

  // 前往付款按鈕點擊事件
  submintOrder(): void {
    if (this.buyerForm.valid) {
      const buyerData = this.buyerForm.value
      const orderId = Date.now();

      const finaOrder = {
        orderId : orderId,
        orderDate: new Date().toISOString(),      
        buyer: buyerData,
        items: this.cartItems,
        total: this.totalAmount,
      }
      localStorage.setItem('lastOrder', JSON.stringify(finaOrder))

      console.log("訂單及訂購人資料已存入 localStorage，準備前往訂房完成頁面。");
      console.log(finaOrder)
      this.router.navigate(['/order-success']); 
      
    } else {
      console.log('表單驗證失敗，請檢查輸入！');
      // 觸發所有欄位錯誤狀態，讓使用者看到哪裡有錯
      this.buyerForm.markAllAsTouched(); 
    }
  }
}