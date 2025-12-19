import { Pipe, PipeTransform } from '@angular/core';

import { Transaction} from '../models/transaction.model';

@Pipe({
  name: 'filterByDescription',
  standalone: true
})
export class FilterByDescriptionPipe implements PipeTransform {
  transform(transactions: Transaction[], searchTerm: string): Transaction[] {
    if (!transactions || !searchTerm) return transactions;
    const term = searchTerm.toLowerCase();
   return transactions.filter(t =>
  (t.description ?? '').toLowerCase().includes(term.toLowerCase())
);

  }
}
