import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreService } from '../../services/store';
import { Item } from '../../models/item';

@Component({
  selector: 'app-item-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './item-list.html'
})
export class ItemListComponent implements OnInit {

  items: Item[] = [];

  constructor(private storeService: StoreService) {}

  ngOnInit() {
    this.loadItems();
  }

  loadItems() {
    this.items = this.storeService.getItems();
  }

  deleteItem(id: number) {
    this.storeService.deleteItem(id);
    this.loadItems();
  }
}