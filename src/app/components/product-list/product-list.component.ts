import { Component } from '@angular/core';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent {
  products = [
  { id: 1, name: 'iPhone 15' },
  { id: 2, name: 'Samsung Galaxy' },
   { id: 3, name: 'Galaxy' },
];


}
