
import { Component, OnInit } from '@angular/core';
import { DeliveryService } from '../../../../core/services/delivery/delivery-service';
import { GetAllDeliveriesResponse } from '../../../../core/services/delivery/delivery-services.interface';

@Component({
  selector: 'app-delivery',
  imports: [],
  templateUrl: './delivery.html',
  styleUrl: './delivery.scss',
})

export class Delivery implements OnInit {

  deliveries: GetAllDeliveriesResponse = [];
  message: string | null = null;
  messageStatus: boolean | null = null;

  constructor(protected readonly deliveryService: DeliveryService) {};

  ngOnInit(): void {
    this.getAllDeliveries();
  };

  getAllDeliveries(): void {
    this.deliveryService.getAllDeliveries().subscribe(response => {
      this.deliveries = response;
    });
  };

  updateStatusDelivery(id: number, status: string): void {
    this.deliveryService.updateStatusDelivery(id, status).subscribe((response) => {
      if(response.id) {
        this.message = `El estado de la entrega con ID ${response.id} ha sido actualizado correctamente`;
        this.messageStatus = true;
      }else {
        this.message = `Error al actualizar el estado de la entrega con ID ${id}`;
        this.messageStatus = false;
      }
    });
  };
}
