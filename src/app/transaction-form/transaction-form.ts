import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TransactionService } from '../transaction-list/transaction.service';
import { Transaction, TransactionType } from '../models/transaction.model';

@Component({
  selector: 'transaction-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card shadow-sm border-0 p-4 form-card">
      <div class="card-header text-center bg-gradient-primary text-white rounded-top py-3">
        <h4 class="mb-0 fw-semibold">💰 Add New Transaction</h4>
      </div>

      <br>
      <br>
          <div class="mb-3">
            <label class="form-label fw-semibold">Name</label>
            <input
              type="text"
              class="form-control"
              placeholder="Enter Name"
              [(ngModel)]="transaction.customerName"
              name="customerName"
              required
            />
          </div>

      <div class="card-body mt-3">
        <form (ngSubmit)="submitTransaction()">
          <div class="mb-3">
            <label class="form-label fw-semibold">Date</label>
            <input
              type="date"
              class="form-control"
              [(ngModel)]="transaction.date"
              name="date"
              required
            />
          </div>

          <div class="mb-3">
            <label class="form-label fw-semibold">Description</label>
            <input
              type="text"
              class="form-control"
              placeholder="Enter description"
              [(ngModel)]="transaction.description"
              name="description"
              required
            />
          </div>

          <div class="mb-3">
            <label class="form-label fw-semibold">Category</label>
            <select
              class="form-select"
              [(ngModel)]="transaction.category"
              name="category"
              required
            >
              <option [ngValue]="{ id: 1, name: 'Cake' }">Cake</option>
              
            </select>
          </div>

          <div class="mb-3">
            <label class="form-label fw-semibold">Type</label>
            <select
              class="form-select"
              [(ngModel)]="transaction.type"
              name="type"
              required
            >
              <option value="INCOME">INCOME</option>
              <option value="EXPENSE">EXPENSE</option>
            </select>
          </div>

          <div class="mb-3">
            <label class="form-label fw-semibold">Amount (₹)</label>
            <input
              type="number"
              class="form-control"
              placeholder="Enter amount"
              [(ngModel)]="transaction.amount"
              name="amount"
              required
            />
          </div>

          <button
            class="btn btn-primary w-100 fw-semibold"
            type="submit"
            [disabled]="loading"
          >
            <i class="bi bi-plus-circle me-2"></i>
            {{ loading ? 'Adding...' : '➕ Add Transaction' }}
          </button>
        </form>

        <div
          *ngIf="successMessage"
          class="alert alert-success text-center mt-3 p-2"
        >
          {{ successMessage }}
        </div>
      </div>
    </div>
  `,
  styles: [`
    .form-card {
      background: #ffffff;
      border-radius: 12px;
      overflow: hidden;
    }
    .bg-gradient-primary {
      background: linear-gradient(135deg, #007bff, #0056b3);
    }
    .form-label {
      font-size: 0.9rem;
      color: #444;
    }
    .form-control, .form-select {
      border-radius: 8px;
    }
    .btn-primary {
      background-color: #007bff;
      border: none;
      border-radius: 8px;
      transition: background 0.2s ease-in-out;
    }
    .btn-primary:hover {
      background-color: #0056b3;
    }
    .alert {
      font-size: 0.9rem;
    }
  `]
})
export class TransactionForm {
 

  @Output() transactionAdded = new EventEmitter<Transaction>();

  transaction: Transaction = {
     type: TransactionType.INCOME,
    amount: 0,
    description: '',
    date: new Date().toISOString().split('T')[0],
    category: { id: 1, name: 'Cake' }
  };

  loading = false;
  successMessage = '';

  constructor(private service: TransactionService) {}

  submitTransaction() {
    if (!this.transaction.amount || !this.transaction.description) return;

    this.loading = true;
    this.successMessage = '';

    this.service.addTransaction(this.transaction).subscribe({
      next: (res) => {
        this.transactionAdded.emit(res as Transaction);
        this.successMessage = '✅ Transaction added successfully!';
        this.resetForm();
        this.loading = false;

        // Hide success message after 2 seconds
        setTimeout(() => (this.successMessage = ''), 2000);
      },
      error: (err) => {
        console.error('Add transaction failed', err);
        this.loading = false;
      }
    });
  }

  resetForm() {
    this.transaction = {
      type: TransactionType.INCOME,
      amount: 0,
      description: '',
      date: new Date().toISOString().split('T')[0],
      category: { id: 1, name: 'Cake' }
    };
  }
}

