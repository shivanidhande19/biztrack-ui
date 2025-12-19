// import { Component } from '@angular/core';
// import { FormsModule } from '@angular/forms';
// import { OrdersService, Order } from './order.service';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-orders',
//   standalone: true,
//   imports: [CommonModule, FormsModule],   // ✅ ADD FORMSMODULE HERE
//   templateUrl: './orders.component.html',
//   styleUrls: ['./orders.component.css']
// })
// export class OrdersComponent {

//   orders: Order[] = [];

//   newOrder: Order = {
//     customerName: '',
//     orderDate: '',
//     deliveryDate: '',
//     description: '',
//     advanceAmount: 0,
//     totalAmount: 0,
//     pendingAmount: 0,
//     status: 'Pending',
//     categoryId: 1
//   };

//   constructor(private svc: OrdersService) {}

//   ngOnInit() {
//     this.loadOrders();
//   }

//   loadOrders() {
//     this.svc.getOrders().subscribe({
//       next: (data) => this.orders = data,
//       error: (err) => console.error('Error loading orders', err)
//     });
//   }

//   addOrder() {
//   this.newOrder.pendingAmount =
//     this.newOrder.totalAmount - this.newOrder.advanceAmount;

//   this.svc.addOrder(this.newOrder).subscribe((savedOrder) => {
//     alert('Order added successfully!');

//     // ⭐ If order is completed, create a transaction automatically
//     if (savedOrder.status === 'Completed') {
//       this.svc.createTransactionFromOrder(savedOrder.id!).subscribe(() => {
//         console.log("Transaction created for completed order");
//       });
//     }

//     this.loadOrders();

//     this.newOrder = {
//       customerName: '',
//       orderDate: '',
//       deliveryDate: '',
//       description: '',
//       advanceAmount: 0,
//       totalAmount: 0,
//       pendingAmount: 0,
//       status: 'Pending',
//       categoryId: 1
//     };
//   });
// }

//   deleteOrder(id: number | undefined) {
//   if (!id) return;

//   if (confirm("Are you sure you want to delete this order?")) {
//     this.svc.deleteOrder(id).subscribe({
//       next: () => {
//         alert("Order deleted!");
//         this.loadOrders();
//       },
//       error: (err) => console.error("Error deleting order", err)
//     });
//   }
// }

// }

import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrdersService } from './order.service';
import { Order } from '../models/order.model';
import { TransactionService } from '../transaction-list/transaction.service';
import { Transaction, TransactionType } from '../models/transaction.model';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.css']
})
export class OrdersComponent {
  @Input() categoryId: number = 1;
  @Output() orderCompleted = new EventEmitter<void>();

  orders: Order[] = [];
  newOrder: Order = this.blankOrder();

  loading = false;

  constructor(
    private svc: OrdersService,
    private txnSvc: TransactionService
  ) {}

  ngOnInit() {
    this.loadOrders();
  }

  private blankOrder(): Order {
    return {
      customerName: '',
      orderDate: new Date().toISOString().split('T')[0],
      deliveryDate: '',
      description: '',
      advanceAmount: 0,
      totalAmount: 0,
      pendingAmount: 0,
      status: 'Pending',
      categoryId: this.categoryId,
      type: TransactionType.INCOME
    };
  }

  loadOrders() {
    this.svc.getOrders().subscribe({
      next: (data) => {
        this.orders = data.filter(o => (o.categoryId ?? 1) === (this.categoryId ?? 1));
      },
      error: (err) => console.error('Error loading orders', err)
    });
  }

  addOrder() {
    if (!this.newOrder.customerName || !this.newOrder.orderDate || !this.newOrder.totalAmount) {
      alert('Please provide required fields');
      return;
    }

    this.newOrder.pendingAmount =
      (this.newOrder.totalAmount || 0) - (this.newOrder.advanceAmount || 0);

    this.newOrder.categoryId = this.categoryId;
    this.newOrder.type = TransactionType.INCOME;

    this.svc.addOrder(this.newOrder).subscribe({
      next: () => {
        this.loadOrders();
        this.newOrder = this.blankOrder();
      },
      error: (err) => console.error('Add order failed', err)
    });
  }

  deleteOrder(id?: number) {
    if (!id) return;
    if (!confirm('Delete this order?')) return;

    this.svc.deleteOrder(id).subscribe({
      next: () => this.loadOrders(),
      error: (err) => console.error('Delete failed', err)
    });
  }

  completeOrder(order: Order) {
    const updated: Order = { ...order, status: 'Completed', pendingAmount: 0 };

    this.svc.updateOrder(order.id!, updated).subscribe({
      next: () => {
        const txn: Transaction = {
          type: TransactionType.INCOME,
          amount: order.totalAmount,
          description: `Order: ${order.customerName}`,
          date: order.deliveryDate || new Date().toISOString().split('T')[0],
          category: { id: order.categoryId ?? 1 },
          customerName: order.customerName  // ⭐ Link customer name!
        };

        this.txnSvc.addTransaction(txn).subscribe({
          next: () => {
            this.loadOrders();
            this.orderCompleted.emit();
          },
          error: (err) => {
            console.error('Failed to create transaction', err);
            this.loadOrders();
            this.orderCompleted.emit();
          }
        });
      },
      error: (err) => console.error('Order update failed', err)
    });
  }
}
