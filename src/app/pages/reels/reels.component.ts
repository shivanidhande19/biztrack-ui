
import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';
import { TransactionListComponent } from '../../transaction-list/transaction-list';
import { OrdersComponent } from '../../orders/orders.component';

@Component({
  selector: 'app-reels',
  standalone: true,
  imports: [
    CommonModule
],
  templateUrl: './reels.html',
  styleUrls: ['./reels.css']
})
export class ReelsComponent {

  totalIncome = 0;
  totalExpense = 0;
  balance = 0;

  // Called when transaction-list emits summary
  onSummaryUpdate(summary: { income: number; expense: number; balance: number }) {
    this.totalIncome = summary.income;
    this.totalExpense = summary.expense;
    this.balance = summary.balance;
  }

  // Called when orders are updated
  refreshDashboard() {
    // Reset totals; the transaction-list will re-emit updated summary
    this.totalIncome = 0;
    this.totalExpense = 0;
    this.balance = 0;
  }
}

