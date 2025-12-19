// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';

// export interface Transaction {
//   id?: number;
//   type: 'INCOME' | 'EXPENSE';
//   amount: number;
//   description: string;
//   date: string;
//   category: { id: number; name?: string };
// }

// @Injectable({ providedIn: 'root' })
// export class TransactionService {
//   private baseUrl = 'http://localhost:8080/api/transactions';

//   constructor(private http: HttpClient) {}

//   getTransactions(): Observable<Transaction[]> {
//     return this.http.get<Transaction[]>(this.baseUrl);
//   }

//   addTransaction(transaction: Transaction) {
//     return this.http.post<Transaction>(this.baseUrl, transaction);
//   }

//   deleteTransaction(id: number) {
//     return this.http.delete(`${this.baseUrl}/${id}`);
//   }
// }

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Transaction } from '../models/transaction.model';

@Injectable({ providedIn: 'root' })
export class TransactionService {
  private baseUrl = 'http://localhost:8080/api/transactions';

  constructor(private http: HttpClient) {}

  getTransactions(): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(this.baseUrl);
  }

  addTransaction(transaction: Transaction): Observable<Transaction> {
    return this.http.post<Transaction>(this.baseUrl, transaction);
  }

  deleteTransaction(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
