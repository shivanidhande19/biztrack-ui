import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { OrdersService } from '../order.service';
import { Order } from '../../models/order.model';

@Component({
  selector: 'order-add',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './order-add.component.html',
  styleUrls: ['./order-add.component.css']
})
export class OrderAddComponent {

  order: Order = {
    customerName: '',
    orderDate: '',
    deliveryDate: '',
    description: '',
    advanceAmount: 0,
    totalAmount: 0,
    pendingAmount: 0,
    status: 'Pending',
    categoryId: 1, // Default cake orders
    type: 'Income' 
  };

  constructor(private svc: OrdersService) {}

  submit() {
    if (!this.order.customerName || !this.order.orderDate || !this.order.totalAmount) {
      alert('Please fill required fields!');
      return;
    }

    this.order.pendingAmount = this.order.totalAmount - this.order.advanceAmount;

    this.svc.addOrder(this.order).subscribe(() => {
      alert('Order added successfully!');
      this.order = {
        customerName: '',
        orderDate: '',
        deliveryDate: '',
        description: '',
        advanceAmount: 0,
        totalAmount: 0,
        pendingAmount: 0,
        status: 'Pending',
        categoryId: 1,
        type: 'Income'
      };
    });
  }
}

