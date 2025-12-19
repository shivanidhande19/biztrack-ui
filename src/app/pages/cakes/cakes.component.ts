// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { TransactionList } from '../../transaction-list/transaction-list';
// import { OrdersComponent } from '../../orders/orders.component';

// @Component({
//   selector: 'app-cakes',
//   standalone: true,
//   imports: [
//     CommonModule,
//     TransactionList,   // ✔ needed for transaction-list
//     OrdersComponent    // ✔ needed for order form + table
//   ],
//   templateUrl: './cakes.html',
//   styleUrls: ['./cakes.css']
// })
// export class CakesComponent {

//   totalIncome = 0;
//   totalExpense = 0;
//   balance = 0;

//   // ✔ this receives summary from transaction-list
//   onSummaryUpdate(summary: any) {
//     this.totalIncome = summary.income;
//     this.totalExpense = summary.expense;
//     this.balance = summary.balance;
//   }
// }


// import { Component, ViewChild } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { TransactionListComponent } from '../../transaction-list/transaction-list';
// import { OrdersComponent } from '../../orders/orders.component';
// import { TransactionService } from '../../transaction-list/transaction.service';
// import { OrdersService, Order } from '../../orders/order.service';
// import { Transaction } from '../../models/transaction.model';

// @Component({
//   selector: 'app-cakes',
//   standalone: true,
//   imports: [
//     CommonModule,
//     TransactionListComponent,
//     OrdersComponent
//   ],
//   templateUrl: './cakes.html',
//   styleUrls: ['./cakes.css']
// })
// export class CakesComponent {

//   // ⭐ Access the transaction table component
//   @ViewChild(TransactionListComponent)
//   txnList!: TransactionListComponent;

//   totalIncome = 0;
//   totalExpense = 0;
//   balance = 0;

//   constructor(
//     private txnSvc: TransactionService,
//     private ordersSvc: OrdersService
//   ) {}

//   // Called by transaction-list summary
//   onSummaryUpdate(summary: { income: number; expense: number; balance: number }) {
//     this.totalIncome = summary.income;
//     this.totalExpense = summary.expense;
//     this.balance = summary.balance;
//   }

//   // ⭐ Called when OrdersComponent emits "orderCompleted"
//   refreshDashboard() {
//     console.log("Refreshing Dashboard…");

//     // Reload transactions → updates table + summary
//     if (this.txnList) {
//       this.txnList.load();
//     }

//     // Optional: reload orders (if you show pending orders separately later)
//     this.ordersSvc.getOrders().subscribe();
//   }

//   // Optional function (if you trigger completion manually)
//   markAsCompleted(order: Order) {
//     if (order.status === 'Completed') return;

//     const updatedOrder = { ...order, status: 'Completed', pendingAmount: 0 };

//     this.ordersSvc.updateOrder(order.id!, updatedOrder).subscribe({
//       next: () => {
//         const txn: Transaction = {
//           type: 'INCOME',
//           amount: order.totalAmount,
//           description: `Order: ${order.customerName}`,
//           date: order.deliveryDate,
//           category: { id: order.categoryId }
//         };

//         this.txnSvc.addTransaction(txn).subscribe({
//           next: () => this.refreshDashboard(),
//           error: e => console.error('Transaction add failed', e)
//         });
//       },
//       error: err => console.error('Order update failed', err)
//     });
//   }
// }

import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TransactionListComponent } from '../../transaction-list/transaction-list';
import { OrdersComponent } from '../../orders/orders.component';
import { Transaction } from '../../models/transaction.model';

@Component({
  selector: 'app-cakes',
  standalone: true,
  imports: [CommonModule, TransactionListComponent, OrdersComponent],
  templateUrl: './cakes.html',
  styleUrls: ['./cakes.css']
})
export class CakesComponent {
  @ViewChild(TransactionListComponent) txnList!: TransactionListComponent;

  cakeCategoryId = 1;

  totalIncome = 0;
  totalExpense = 0;
  balance = 0;

  // receives summary from transaction-list
  onSummaryUpdate(summary: { income: number; expense: number; balance: number }) {
    this.totalIncome = summary.income;
    this.totalExpense = summary.expense;
    this.balance = summary.balance;
  }

  // When orders cause new transactions (child emits), reload transactions
  onOrderCompleted() {
    if (this.txnList) this.txnList.load();
  }
}


