import { Food } from "./Food";

export class CartItem {
  food!: Food;
  quantity: number = 1;
}