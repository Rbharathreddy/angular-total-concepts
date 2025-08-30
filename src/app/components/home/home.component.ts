import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
   categories = {
    bread: {
      checked: false,
      items: [
        { name: 'Milk Bread', checked: false },
        { name: 'Brown Bread', checked: false },
        { name: 'Cream Bread', checked: false }
      ]
    },
    fruits: {
      checked: false,
      items: [
        { name: 'Mango', checked: false },
        { name: 'Apple', checked: false },
        { name: 'Grapes', checked: false }
      ]
    }
  };

  // Parent checkbox toggle → update all children
  onCategoryToggle(categoryKey: 'bread' | 'fruits') {
    const category = this.categories[categoryKey];
    category.items.forEach(item => item.checked = category.checked);
  }

  // Child checkbox toggle → update parent checkbox
  onItemToggle(categoryKey: 'bread' | 'fruits') {
    const category = this.categories[categoryKey];
    category.checked = category.items.every(item => item.checked);
  }
}