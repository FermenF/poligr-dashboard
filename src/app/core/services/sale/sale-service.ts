import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CreateSaleRequestDTO, GetAllSalesResponse, Sale } from './sale-service.interface';

@Injectable({
  providedIn: 'root',
})

export class SaleService {

  constructor(protected readonly http: HttpClient) {};

  getAllSales(): Observable<GetAllSalesResponse> {
    const url = 'https://ventas-al0w.onrender.com/sales';
    return this.http.get<GetAllSalesResponse>(url);
  };

  createSale(data: CreateSaleRequestDTO): Observable<Sale> {
    const url = 'https://ventas-al0w.onrender.com/sales';
    return this.http.post<Sale>(url, data);
  };
}
