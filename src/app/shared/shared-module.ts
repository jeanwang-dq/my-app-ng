import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Header } from './components/header/header';

// ✨ 導入新增的元件 (假設路徑正確)
import { RoomType } from './components/room-type/room-type'; 
import { PlanOption } from './components/plan-option/plan-option';
import { FormsModule } from '@angular/forms'; 

@NgModule({
  declarations: [
    Header,
    RoomType,
    PlanOption 
  ],
  imports: [
    CommonModule,
    RouterModule,
    FormsModule
  ],
  exports: [
    Header,
    CommonModule,
    RouterModule,
    RoomType,
    PlanOption,
  ]
})
export class SharedModule { }

// import { NgModule } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { RouterModule } from '@angular/router';
// import { Header } from './components/header/header';




// @NgModule({
//   declarations: [
//     Header
    
//   ],
//   imports: [
//     CommonModule,
//     RouterModule
//   ],
//   exports: [
//     Header,
//     CommonModule,
//     RouterModule
//   ]
// })
// export class SharedModule { }
