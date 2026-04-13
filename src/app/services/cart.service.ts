import { Injectable } from '@angular/core';
import { Cart } from '../shared/models/cart';
import { Food } from '../shared/models/Food';
import { CartItem } from '../shared/models/cartItem';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cart: Cart = new Cart();

  constructor() {
    const data = localStorage.getItem('cart');
    if (data) {
      this.cart = JSON.parse(data);
    }
  }

  // 🛒 Add to Cart
  addToCart(food: Food): void {
    let item = this.cart.items.find(i => i.food.id === food.id);

    if (item) {
      item.quantity++;
    } else {
      const newItem = new CartItem();
      newItem.food = food;
      this.cart.items.push(newItem);
    }

    this.saveCart(); // ✅ IMPORTANT
  }

  // 📦 Get Cart
  getCart(): Cart {
    return this.cart;
  }

 increaseQuantity(foodId: string) {
  let item = this.cart.items.find(i => i.food.id === foodId);
  if (item) item.quantity++;
  this.saveCart();
}

decreaseQuantity(foodId: string) {
  let item = this.cart.items.find(i => i.food.id === foodId);
  if (item && item.quantity > 1) {
    item.quantity--;
  }
  this.saveCart();
}

removeItem(foodId: string) {
  this.cart.items = this.cart.items.filter(i => i.food.id !== foodId);
  this.saveCart();
}

  // 💾 Save to LocalStorage
  private saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cart));
  }
}