import { Component,OnInit } from '@angular/core';

import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})


export class ProductDetailComponent implements OnInit {
  productId: any;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    // let productId=(this.route.snapshot.params['id'])
    
  }
}
