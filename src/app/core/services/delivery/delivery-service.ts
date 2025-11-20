import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GetAllDeliveriesResponse, UpdateStatusDeliveryResponse } from './delivery-services.interface';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})

export class DeliveryService {

  constructor(protected readonly http: HttpClient) {};

  getAllDeliveries(): Observable<GetAllDeliveriesResponse> {
    const url = 'https://ventas-al0w.onrender.com/deliveries';
    return this.http.get<GetAllDeliveriesResponse>(url);
  };

  updateStatusDelivery(id: number, status: string): Observable<UpdateStatusDeliveryResponse> {
    const url = `https://ventas-al0w.onrender.com/deliveries/${id}/${status}`;
    return this.http.post<UpdateStatusDeliveryResponse>(url, {});
  };
}