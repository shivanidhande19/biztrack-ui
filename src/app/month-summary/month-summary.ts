import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'month-summary',
  standalone: true,
  imports: [CommonModule],
  template: `<div class="mt-3">Month summary will go here</div>`
})
export class MonthSummary {}
