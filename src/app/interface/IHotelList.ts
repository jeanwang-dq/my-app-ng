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
  plan_id: number;
  plan_name: string;
  description: string;
  final_price: number;
}

