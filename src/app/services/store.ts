import { Injectable } from '@angular/core';
import { Item } from '../models/item';

@Injectable({
  providedIn: 'root'
})
export class StoreService {

  private items: Item[] = [
    { id: 1, name: 'Rice', price: 20, quantity: 50 },
    { id: 2, name: 'Soap', price: 5, quantity: 100 }
  ];

  getItems(): Item[] {
    return this.items;
  }

  addItem(item: Item) {
    item.id = this.items.length + 1;
    this.items.push({ ...item });
  }

  deleteItem(id: number) {
    this.items = this.items.filter(item => item.id !== id);
  }
}