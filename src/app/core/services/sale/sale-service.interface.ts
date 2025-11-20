export interface SaleItem {
    id: number;
    product_id: number;
    quantity: number;
    comment: string;
    price: number;   
    discount: number;
    taxes_amount: number;
    total_item: number;
};

export interface Sale {
    id: number;
    customer_id: number;
    seller_id: number;
    date: string;
    comments: string;
    delivery_status: string;
    created_at: string;
    total: number;
    sale_items: SaleItem[];
};

export type GetAllSalesResponse = Sale[];

export interface CreateSaleItemDTO {
    product_id: number;
    quantity: number;
    comment: string;
    discount: number;
};

export interface CreateSaleDTO {
    customer_id: number;
    seller_id: number;
    date: string;
    comments: string;
    sale_items_attributes: CreateSaleItemDTO[];
};

export interface CreateSaleRequestDTO {
    sale: CreateSaleDTO;
};
