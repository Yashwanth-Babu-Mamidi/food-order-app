import { Component, OnInit } from '@angular/core';
import { FoodService } from '../services/food.service';
import { CartService } from '../services/cart.service';
import { Food } from '../shared/models/Food';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  searchTerm: string = '';

  foods: Food[] = [];      // filtered list
  allFoods: Food[] = [];   // original list

  constructor(
    private foodService: FoodService,
    private cartService: CartService
  ) {}

 tags: any[] = [];
selectedTag: string = 'All';

ngOnInit(): void {
  this.allFoods = this.foodService.getAll();
  this.foods = this.allFoods;

  // ✅ LOAD TAGS
  this.tags = this.foodService.getAllTags();
}

filterByTag(tag: string) {
  this.selectedTag = tag;
  this.foods = this.foodService.getAllFoodsByTag(tag);
}

  // 🔍 Search
  search() {
    this.foods = this.allFoods.filter(food =>
      food.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  // 🛒 Add to Cart
  addToCart(food: Food) {
    this.cartService.addToCart(food);
    alert(food.name + ' added to cart!');
  }
}