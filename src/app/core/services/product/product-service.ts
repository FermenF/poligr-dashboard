import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GetAllProductsResponse } from './product-service.interface';

@Injectable({
  providedIn: 'root',
})

export class ProductService {

  constructor(private readonly http: HttpClient) {};

  getAllProducts(): Observable<GetAllProductsResponse> {
    const url = 'https://ventas-al0w.onrender.com/products';
    return this.http.get<GetAllProductsResponse>(url);
  };

}
