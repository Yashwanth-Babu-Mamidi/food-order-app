import { Component, OnInit } from '@angular/core';
import { CartService } from '../services/cart.service';
import { Cart } from '../shared/models/cart';

@Component({
  selector: 'app-cart-page',
  templateUrl: './cart-page.component.html',
  styleUrls: ['./cart-page.component.css']
})
export class CartPageComponent implements OnInit {

  cart!: Cart;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cart = this.cartService.getCart();
  }

 increase(foodId: string) {
  this.cartService.increaseQuantity(foodId);
}

decrease(foodId: string) {
  this.cartService.decreaseQuantity(foodId);
}

remove(foodId: string) {
  this.cartService.removeItem(foodId);
}
}