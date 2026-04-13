import { CartItem } from "./cartItem";

export class Cart {
  items: CartItem[] = [];

  get totalPrice(): number {
    return this.items.reduce((sum, item) =>
      sum + item.food.price * item.quantity, 0);
  }
}