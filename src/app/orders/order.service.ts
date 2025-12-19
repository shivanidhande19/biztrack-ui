// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';

// export interface Order {
//   id?: number;
//   customerName: string;
//   orderDate: string;       // ISO date string
//   deliveryDate: string;    // ISO date string
//   description?: string;
//   advanceAmount: number;
//   totalAmount: number;
//   pendingAmount?: number;
//   status: 'Pending' | 'In Progress' | 'Completed';
//   categoryId?: number;
// }

// @Injectable({ providedIn: 'root' })
// export class OrdersService {
//   private baseUrl = 'http://localhost:8080/api/orders';

//   constructor(private http: HttpClient) {}

//   getOrders(): Observable<Order[]> {
//     return this.http.get<Order[]>(this.baseUrl);
//   }

//   getOrdersByCategory(catId: number) {
//     return this.http.get<Order[]>(`${this.baseUrl}/category/${catId}`);
//   }

//   addOrder(order: Order) {
//     return this.http.post<Order>(this.baseUrl, order);
//   }

//   deleteOrder(id: number) {
//     return this.http.delete(`${this.baseUrl}/${id}`);
//   }
//   createTransactionFromOrder(orderId: number) {
//   return this.http.post(`http://localhost:8080/api/orders/${orderId}/create-transaction`, {});
// }

// }

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order } from '../models/order.model';

@Injectable({ providedIn: 'root' })
export class OrdersService {
  private baseUrl = 'http://localhost:8080/api/orders';

  constructor(private http: HttpClient) {}

  getOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(this.baseUrl);
  }

  addOrder(order: Order): Observable<Order> {
    return this.http.post<Order>(this.baseUrl, order);
  }

  updateOrder(id: number, order: Order): Observable<Order> {
    return this.http.put<Order>(`${this.baseUrl}/${id}`, order);
  }

  deleteOrder(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  // optional endpoint on backend that creates transaction from order (if you provide it)
  createTransactionFromOrder(orderId: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/${orderId}/create-transaction`, {});
  }
}





