import { GetAllSalesResponse } from './../../../../core/services/sale/sale-service.interface';
import { Component, OnInit } from '@angular/core';
import { SaleService } from '../../../../core/services/sale/sale-service';
import { CustomerService } from '../../../../core/services/customer/customer-service';
import { GetAllCustomersResponse } from '../../../../core/services/customer/customer.interface';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { ProductService } from '../../../../core/services/product/product-service';
import { GetAllProductsResponse } from '../../../../core/services/product/product-service.interface';

@Component({
  selector: 'app-sale',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './sale.html',
  styleUrl: './sale.scss',
})
export class Sale implements OnInit {

  sales: GetAllSalesResponse = [];
  customers: GetAllCustomersResponse = [];
  form!: FormGroup;
  message: null | string = null;
  messageStatus: boolean | null = null;
  showCreateModal = false;
  openDetailModalId: number | null = null;

  products: GetAllProductsResponse = [];

  constructor(
    protected readonly saleService: SaleService, 
    protected readonly customerService: CustomerService, 
    protected readonly productService: ProductService,
    protected readonly fb: FormBuilder) {};

  ngOnInit(): void {
    this.getAllSales();
    this.getAllCustomers();
    this.getAllProducts();

    this.form = this.fb.group({
      customer_id: ['', Validators.required],
      seller_id: [1],
      date: ['', Validators.required],
      comments: [''],
      sale_items_attributes: this.fb.array([]),
    });
  };

  getAllSales(): void {
    this.saleService.getAllSales().subscribe(response => {
      this.sales = response;
    });
  };

  getAllCustomers(): void {
    this.customerService.getAllCustomers().subscribe(response => {
      this.customers = response;
    });
  };

  getAllProducts(): void {
    this.productService.getAllProducts().subscribe(response => {
      this.products = response;
    });
  };

  addItem() {
    this.items.push(
      this.fb.group({
        product_id: ['', Validators.required],
        quantity: [1, Validators.required],
        comment: [''],
        discount: [0]
      })
    );
  };

  removeItem(i: number) {
    this.items.removeAt(i);
  };

  submit() {
    this.saleService.createSale(this.form.value).subscribe(response => {
      if(response.id) {
        this.message = "Venta agregada correctamente.";
        this.messageStatus = true;
      }else {
        this.message = "Error al agregar venta.";
        this.messageStatus = false;
      }
    });
  };

  openCreateModal(): void {
    this.showCreateModal = true;
  }

  closeCreateModal(): void {
    this.showCreateModal = false;
    this.form.reset();
    this.message = null;
    this.messageStatus = null;
    this.items.clear();
  }

  openDetailModal(id: number): void {
    this.openDetailModalId = id;
  }

  closeDetailModal(): void {
    this.openDetailModalId = null;
  }

  get items(): FormArray {
    return this.form.get('sale_items_attributes') as FormArray;
  };
}
