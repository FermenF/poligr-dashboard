export interface Delivery {
  id: number;
  customer_id: number;
  seller_id: number;
  date: string; 
  comments: string;
  delivery_status: "PENDIENTE" | "ALMACENADO" | "ANULADA" | string;
  created_at: string;  
  total: number | string;
  sale_items: DeliveryItem[];
}

export interface DeliveryItem {
  id: number;
  product_id: number;
  quantity: number | string;
  comment: string;
  price: number | string;
  discount: number | string;
  taxes_amount: number | string;
  total_item: number | string;
}

export type GetAllDeliveriesResponse = Delivery[];
export type UpdateStatusDeliveryResponse = Delivery;