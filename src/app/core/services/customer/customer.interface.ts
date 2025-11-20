export interface Customer {
    id: number;
    name: string;
    email: string;
    identification: string;
};

export type GetAllCustomersResponse = Customer[];

export interface CustomerDto {
    identification: number;
    name: string;
    email: string;
    address: string;
    phone: string;
}