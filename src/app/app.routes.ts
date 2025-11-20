import { Routes } from '@angular/router';
import { Layout } from './ui/components/layout/layout';
import { Home } from './ui/components/pages/home/home';
import { Warehouse } from './ui/components/pages/warehouse/warehouse';
import { Product } from './ui/components/pages/product/product';
import { Sale } from './ui/components/pages/sale/sale';
import { Customer } from './ui/components/pages/customer/customer';
import { Delivery } from './ui/components/pages/delivery/delivery';

export const routes: Routes = [
    {
        path: '',
        component: Layout,
        children: [
            {
                path: '',
                component: Home
            },
            {
                path: 'warehouses',
                component: Warehouse,
            },
            {
                path: 'products',
                component: Product
            },
            {
                path: 'sales',
                component: Sale
            },
            {
                path: 'customers',
                component: Customer
            },
            {
                path: 'deliveries',
                component: Delivery
            }
        ]
    }
];
