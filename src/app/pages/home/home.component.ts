import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TransactionForm } from '../../transaction-form/transaction-form';
import { RouterLink } from '@angular/router';
import { TransactionService } from '../../transaction-list/transaction.service';
import { Transaction } from '../../models/transaction.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, TransactionForm, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  transactions: Transaction[] = [];

  // ✅ This method receives the event emitted by <transaction-form>
  onTransactionAdded(newTransaction: Transaction) {
    console.log('✅ New transaction added:', newTransaction);

    // Add new transaction at the top
    this.transactions.unshift({
      ...newTransaction,
      id: Date.now(),
      date: new Date().toLocaleString()
    });

    // Keep only latest 5
    if (this.transactions.length > 5) {
      this.transactions.pop();
    }
  }
}
