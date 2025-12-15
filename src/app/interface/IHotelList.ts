export interface IHotel {
  hotel_id: string;
  name: string;
  price: number;
  imageUrl: string;
  rating: number;
  location: string;
  favorite: boolean;
  rooms: IRooms[];
}

export interface IRooms {
  room_id: number;
  name: string;
  // price: number;
  imageUrl: string;
  plans: IPlan[];

}
export interface IPlan{
  isSelected: boolean;
  plan_id: number;
  plan_name: string;
  description: string;
  final_price: number;
}

export interface CartItem {
    roomId: number;
    planId: number;
    roomName: string; // 購物車需要顯示房型名稱
    planName: string; // 購物車需要顯示方案名稱
    price: number;
    quantity: number;  
}

export interface CartListResult {
    cartList: CartItem;
    index: number;
}

export interface FinalOrder {
    orderId: number;
    orderDate: string;
    buyer: {
        buyerName: string;
        phoneNumber: string;
        email: string;
    };
    items: CartItem[];
    total: number;
}