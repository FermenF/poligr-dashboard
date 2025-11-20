import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CustomerService } from '../../../../core/services/customer/customer-service';
import { GetAllCustomersResponse } from './../../../../core/services/customer/customer.interface';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-customer',
  imports: [ReactiveFormsModule],
  templateUrl: './customer.html',
  styleUrl: './customer.scss',
})

export class Customer implements OnInit {

  customers:GetAllCustomersResponse = [];
  message: string | null = null;
  messageStatus: boolean | null = null;
  form!: FormGroup;
  show: boolean = false;

  constructor(protected readonly customerService: CustomerService, protected readonly fb: FormBuilder) {};

  ngOnInit(): void {
    this.getAllCustomers();

    this.form = this.fb.group({
      identification: ['', Validators.required],
      name: ['', Validators.required],
      email: ['', Validators.required],
      address: ['', Validators.required],
      phone: ['', Validators.required]
    });
  };

  getAllCustomers(): void {
    this.customerService.getAllCustomers().subscribe(response => {
      this.customers = response;
    });
  };

  submit() {
    this.customerService.createCustomer(this.form.value).subscribe(response => {
      if(response.identification) {
        this.message = 'Cliente registrado correctamente';
        this.messageStatus = true;
        this.getAllCustomers();
      }else {
        this.message = 'Se ha presentado un error al registrar el cliente';
        this.messageStatus = false;
      }
    });
  };

  handleOpenModal(): void {
    this.show = true;
  }

  handleCloseModal(): void {
    this.show = false;
    this.form.reset();
    this.message = null;
    this.messageStatus = null;

    document.body.classList.remove('overflow-hidden', 'modal-open');

    const backdrop = document.querySelector('[data-modal-backdrop]');
    if (backdrop) {
      backdrop.remove();
    }
  }
}
