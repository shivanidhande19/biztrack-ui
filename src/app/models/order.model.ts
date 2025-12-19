// export interface Order {
//   id?: number;
//   customerName: string;
//   orderDate: string;
//   deliveryDate: string;
//   description: string;
//   advanceAmount: number;
//   totalAmount: number;
//   pendingAmount: number;
//   status: 'Pending' | 'Completed';
//   categoryId: number;
//    type?: 'Income' | 'Expense'; 
// }

export interface Order {
  id?: number;
  customerName: string;
  orderDate?: string;
  deliveryDate?: string;
  description?: string;
  advanceAmount: number;
  totalAmount: number;
  pendingAmount: number;
  status: string;
  categoryId?: number;
  type: string;
}

