import { Component } from '@angular/core';
import { AddItemComponent } from './components/add-item/add-item';
import { ItemListComponent } from './components/item-list/item-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AddItemComponent, ItemListComponent],
  templateUrl: './app.html'
})
export class AppComponent {
  title = 'Store Inventory App';

  refreshList() {
    console.log('Item added');
  }
}