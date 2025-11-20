import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../../../core/services/product/product-service';
import { GetAllProductsResponse } from '../../../../core/services/product/product-service.interface';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.scss',
})

export class Product implements OnInit {

  products: GetAllProductsResponse = [];
  constructor(protected readonly productService: ProductService) {};

  ngOnInit(): void {
    this.getAllProducts();
  };

  getAllProducts(): void {
    this.productService.getAllProducts().subscribe(response => {
      this.products = response;
    });
  };
}
