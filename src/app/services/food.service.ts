import { Injectable } from '@angular/core';
import { sample_foods, sample_tags } from 'src/data';
import { Food } from '../shared/models/Food';
import { Tag } from '../shared/models/Tag';

@Injectable({
  providedIn: 'root'
})
export class FoodService {

  constructor() {}

  // ✅ Get all foods
  getAll(): Food[] {
    return sample_foods;
  }

  // ✅ Search
  getAllFoodsBySearchTerm(searchTerm: string): Food[] {
    return this.getAll().filter(food =>
      food.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  // ✅ Get all tags
  getAllTags(): Tag[] {
    return sample_tags;
  }

  // ✅ Filter by tag
  getAllFoodsByTag(tag: string): Food[] {
    return tag === 'All'
      ? this.getAll()
      : this.getAll().filter(food => food.tags?.includes(tag));
  }

  // ✅ Get by ID
  getFoodById(foodId: string): Food {
    return this.getAll().find(food => food.id === foodId) ?? new Food();
  }
}