// import { Component, EventEmitter, Input, Output } from '@angular/core';
// import { CommonModule, NgClass, NgIf } from '@angular/common';
// import { TransactionService, Transaction } from '../transaction.service';

// @Component({
//   selector: 'transaction-list',
//   standalone: true,
//   imports: [CommonModule, NgIf, NgClass],
//   templateUrl: './transaction-list.html',
//   styleUrls: ['./transaction-list.css']
// })
// export class TransactionList {

//   @Input() categoryFilter: number | null = null;
//   @Output() summaryChanged = new EventEmitter<any>();

//   transactions: Transaction[] = [];

//   // popup state
//   showDeletePopup = false;
//   deleteId: number | null = null;

//   constructor(private service: TransactionService) {}

//   ngOnInit() {
//     this.loadTransactions();
//   }

//   loadTransactions() {
//     this.service.getTransactions().subscribe(res => {
//       if (this.categoryFilter) {
//         this.transactions = res.filter(x => x.category.id === this.categoryFilter);
//       } else {
//         this.transactions = res;
//       }

//       this.updateSummary();
//     });
//   }

//   updateSummary() {
//     let income = 0;
//     let expense = 0;

//     this.transactions.forEach(t => {
//       if (t.type === 'INCOME') income += t.amount;
//       else expense += t.amount;
//     });

//     this.summaryChanged.emit({
//       income,
//       expense,
//       balance: income - expense
//     });
//   }

//   // open popup
//   openDeletePopup(id: number) {
//     this.deleteId = id;
//     this.showDeletePopup = true;
//   }

//   // close popup
//   cancelDelete() {
//     this.showDeletePopup = false;
//     this.deleteId = null;
//   }

//   // confirm delete
//   confirmDelete() {
//     if (!this.deleteId) return;

//     this.service.deleteTransaction(this.deleteId).subscribe(() => {
//       this.showDeletePopup = false;
//       this.loadTransactions();
//     });
//   }
// }
// import { Component, Input, Output, EventEmitter } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { TransactionService } from './transaction.service';
// import { Transaction } from '../models/transaction.model';

// @Component({
//   selector: 'transaction-list',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './transaction-list.html',
//   styleUrls: ['./transaction-list.css']
// })
// export class TransactionListComponent {
//   @Input() categoryFilter?: number | null = null;
//   @Output() summaryChanged = new EventEmitter<{ income: number; expense: number; balance: number }>();

//   transactions: Transaction[] = [];
//   incomeTransactions: Transaction[] = [];
//   expenseTransactions: Transaction[] = [];

//   constructor(private svc: TransactionService) {}

//   ngOnInit() {
//     this.load();
//   }

//   load(): void {
//     this.svc.getTransactions().subscribe({
//       next: (res) => {
//         const filtered = this.categoryFilter != null
//           ? res.filter(t => (t.category?.id ?? null) === this.categoryFilter)
//           : res;

//         this.transactions = filtered;
//         this.incomeTransactions = filtered.filter(t => t.type === 'INCOME');
//         this.expenseTransactions = filtered.filter(t => t.type === 'EXPENSE');

//         this.emitSummary();
//       },
//       error: (err) => {
//         console.error('Failed loading transactions', err);
//         this.transactions = [];
//         this.incomeTransactions = [];
//         this.expenseTransactions = [];
//         this.emitSummary();
//       }
//     });
//   }

//   deleteTransaction(id?: number): void {
//     if (!id) return;
//     if (!confirm('Are you sure you want to delete this transaction?')) return;

//     this.svc.deleteTransaction(id).subscribe({
//       next: () => this.load(),
//       error: (e) => console.error('Delete failed', e)
//     });
//   }

//   private emitSummary(): void {
//     const income = this.incomeTransactions.reduce((s, t) => s + (t.amount || 0), 0);
//     const expense = this.expenseTransactions.reduce((s, t) => s + (t.amount || 0), 0);
//     this.summaryChanged.emit({ income, expense, balance: income - expense });
//   }

//   // ✅ Make sure method is public and handles undefined/null safely
//   public formatDate(dateStr?: string | null): string {
//     if (!dateStr) return '-';
//     const d = new Date(dateStr);
//     if (isNaN(d.getTime())) return '-';
//     return `${d.getDate().toString().padStart(2,'0')}-${(d.getMonth()+1).toString().padStart(2,'0')}-${d.getFullYear()}`;
//   }
// }

import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TransactionService } from './transaction.service';
import { Transaction } from '../models/transaction.model';

@Component({
  selector: 'transaction-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './transaction-list.html',
  styleUrls: ['./transaction-list.css']
})
export class TransactionListComponent {
  @Input() categoryFilter?: number | null = null; // e.g. 1 = cake, 2 = reels
  @Output() summaryChanged = new EventEmitter<{ income: number; expense: number; balance: number }>();

  transactions: Transaction[] = [];
  incomeTransactions: Transaction[] = [];
  expenseTransactions: Transaction[] = [];

  loading = false;

  constructor(private svc: TransactionService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;
    this.svc.getTransactions().subscribe({
      next: (res) => {
        const filtered = this.categoryFilter != null
          ? res.filter(t => (t.category?.id ?? null) === this.categoryFilter)
          : res;

        this.transactions = filtered;
        this.incomeTransactions = filtered.filter(t => t.type === 'INCOME');
        this.expenseTransactions = filtered.filter(t => t.type === 'EXPENSE');

        this.emitSummary();
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed loading transactions', err);
        this.transactions = [];
        this.incomeTransactions = [];
        this.expenseTransactions = [];
        this.emitSummary();
        this.loading = false;
      }
    });
  }

  deleteTransaction(id?: number) {
    if (!id) return;
    if (!confirm('Are you sure you want to delete this transaction?')) return;
    this.svc.deleteTransaction(id).subscribe({
      next: () => this.load(),
      error: (e) => console.error('Delete failed', e)
    });
  }

  private emitSummary() {
    const income = this.incomeTransactions.reduce((s, t) => s + (t.amount || 0), 0);
    const expense = this.expenseTransactions.reduce((s, t) => s + (t.amount || 0), 0);
    this.summaryChanged.emit({ income, expense, balance: income - expense });
  }
}

