import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StoreService } from '../../services/store';
import { Item } from '../../models/item';

@Component({
  selector: 'app-add-item',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-item.html'
})
export class AddItemComponent {

  @Output() itemAdded = new EventEmitter<void>();

  item: Item = {
    id: 0,
    name: '',
    price: 0,
    quantity: 0
  };

  constructor(private storeService: StoreService) {}

  addItem() {
    if (!this.item.name || this.item.price <= 0 || this.item.quantity <= 0) {
      alert('Fill all fields correctly');
      return;
    }

    this.storeService.addItem(this.item);

    this.item = { id: 0, name: '', price: 0, quantity: 0 };

    this.itemAdded.emit();
  }
}