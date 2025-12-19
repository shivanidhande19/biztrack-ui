import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // ✅ Import FormsModule
import { OrdersService } from './../order.service';
import { TransactionService } from '../../transaction-list/transaction.service';
import { Order } from '../../models/order.model';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, FormsModule], // ✅ Add FormsModule here
  templateUrl: './order-list.component.html',
  styleUrls: ['./order-list.component.css']
})
export class OrderListComponent {
   @Input() categoryId!: number; // ✅ this was missing
  @Output() orderCompleted = new EventEmitter<any>();
  orders: Order[] = [];

  constructor(
    private ordersSvc: OrdersService,
    private txnSvc: TransactionService
  ) {}

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.ordersSvc.getOrders().subscribe(res => this.orders = res);
  }

  addOrder(order: any) {
    order.status = 'Pending';
    order.categoryId = order.categoryId || 1; // Default category if needed
    this.ordersSvc.addOrder(order).subscribe(() => this.loadOrders());
  }

  completeOrder(order: Order) {
    const updated = { ...order, status: 'Completed' };
    this.ordersSvc.updateOrder(order.id!, updated).subscribe(() => {
      this.loadOrders();
      // Optionally create a Transaction here
    });
  }

  deleteOrder(order: Order) {
    if (!confirm('Delete this order?')) return;
    this.ordersSvc.deleteOrder(order.id!).subscribe(() => this.loadOrders());
  }
}

