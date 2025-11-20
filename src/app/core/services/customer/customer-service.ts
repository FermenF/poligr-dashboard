import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Customer, CustomerDto, GetAllCustomersResponse } from './customer.interface';

@Injectable({
  providedIn: 'root',
})

export class CustomerService {

  constructor(protected readonly http: HttpClient) {};

  getAllCustomers(): Observable<GetAllCustomersResponse> {
    const url = 'https://ventas-al0w.onrender.com/customers';
    return this.http.get<GetAllCustomersResponse>(url);
  };

  createCustomer(data: CustomerDto ): Observable<Customer> {
    const url = 'https://ventas-al0w.onrender.com/customers';
    return this.http.post<Customer>(url, { customer: data });
  };
}
