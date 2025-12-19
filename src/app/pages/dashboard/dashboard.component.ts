// import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { RouterLink } from '@angular/router';
// import Chart from 'chart.js/auto';
// import { TransactionService } from '../../transaction-list/transaction.service';
// import { Transaction } from '../../models/transaction.model';

// @Component({
//   selector: 'app-dashboard',
//   standalone: true,
//   imports: [CommonModule, RouterLink],
//   templateUrl: './dashboard.component.html',
//   styleUrls: ['./dashboard.component.css']
// })
// export class DashboardComponent implements AfterViewInit {
//   @ViewChild('pieCanvas') pieCanvas!: ElementRef;
//   @ViewChild('barCanvas') barCanvas!: ElementRef;
//   @ViewChild('categoryCanvas') categoryCanvas!: ElementRef;

//   pieChart: any;
//   barChart: any;
//   categoryChart: any;

//   transactions: Transaction[] = [];

//   constructor(private service: TransactionService) {}

//   ngAfterViewInit() {
//     this.loadData();
//   }

//   loadData() {
//     this.service.getTransactions().subscribe((data) => {
//       this.transactions = data;

//       const cakeIncome = this.sum('cake', 'INCOME');
//       const cakeExpense = this.sum('cake', 'EXPENSE');
//       const reelsIncome = this.sum('reels', 'INCOME');
//       const reelsExpense = this.sum('reels', 'EXPENSE');

//       this.createPieChart(cakeIncome, reelsIncome);
//       this.createBarChart();
//       this.createCategoryChart();
//     });
//   }

//   sum(category: string, type: string) {
//     return this.transactions
//       .filter(t => (t.category?.name || '').toLowerCase() === category && t.type === type)
//       .reduce((s, t) => s + t.amount, 0);
//   }

//   createPieChart(cakeIncome: number, reelsIncome: number) {
//     if (this.pieChart) this.pieChart.destroy();

//     this.pieChart = new Chart(this.pieCanvas.nativeElement, {
//       type: 'pie',
//       data: {
//         labels: ['Cakes Income', 'Reels Income'],
//         datasets: [{
//           data: [cakeIncome, reelsIncome],
//           backgroundColor: ['#ff66b2', '#3399ff']
//         }]
//       },
//       options: {
//         responsive: true,
//         plugins: { legend: { position: 'bottom' }, title: { display: true, text: 'Income Comparison (Cakes vs Reels)' } }
//       }
//     });
//   }

//   createBarChart() {
//     const monthlyIncome = Array(12).fill(0);
//     const monthlyExpense = Array(12).fill(0);

//     this.transactions.forEach(t => {
//       const month = new Date(t.date).getMonth();
//       if (t.type === 'INCOME') monthlyIncome[month] += t.amount;
//       else monthlyExpense[month] += t.amount;
//     });

//     if (this.barChart) this.barChart.destroy();

//     this.barChart = new Chart(this.barCanvas.nativeElement, {
//       type: 'bar',
//       data: {
//         labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
//         datasets: [
//           { label: 'Income', data: monthlyIncome, backgroundColor: '#4caf50' },
//           { label: 'Expense', data: monthlyExpense, backgroundColor: '#f44336' }
//         ]
//       },
//       options: { responsive: true, plugins: { legend: { position: 'bottom' } }, scales: { y: { beginAtZero: true } } }
//     });
//   }

//   createCategoryChart() {
//     const cakeMonthly = Array(12).fill(0);
//     const reelsMonthly = Array(12).fill(0);

//     this.transactions.forEach(t => {
//       const month = new Date(t.date).getMonth();
//       if (t.type === 'INCOME') {
//         if ((t.category?.name || '').toLowerCase() === 'cake') cakeMonthly[month] += t.amount;
//         if ((t.category?.name || '').toLowerCase() === 'reels') reelsMonthly[month] += t.amount;
//       }
//     });

//     if (this.categoryChart) this.categoryChart.destroy();

//     this.categoryChart = new Chart(this.categoryCanvas.nativeElement, {
//       type: 'line',
//       data: {
//         labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
//         datasets: [
//           { label: 'Cake Income', data: cakeMonthly, borderColor: '#ff66b2', backgroundColor: '#ff66b2', fill: false },
//           { label: 'Reels Income', data: reelsMonthly, borderColor: '#3399ff', backgroundColor: '#3399ff', fill: false }
//         ]
//       },
//       options: { responsive: true, plugins: { legend: { position: 'bottom' } }, scales: { y: { beginAtZero: true } } }
//     });
//   }
// }

import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import Chart from 'chart.js/auto';
import { TransactionService } from '../../transaction-list/transaction.service';
import { Transaction } from '../../models/transaction.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements AfterViewInit {
  @ViewChild('pieCanvas') pieCanvas!: ElementRef;
  @ViewChild('barCanvas') barCanvas!: ElementRef;
  @ViewChild('cakeCanvas') cakeCanvas!: ElementRef;

  pieChart: any;
  barChart: any;
  cakeChart: any;

  transactions: Transaction[] = [];

  constructor(private service: TransactionService) {}

  ngAfterViewInit() {
    this.loadData();
  }

  loadData() {
    this.service.getTransactions().subscribe((data) => {
      this.transactions = data;

      const cakeIncome = this.sumCake('INCOME');
      const cakeExpense = this.sumCake('EXPENSE');

      this.createPieChart(cakeIncome, cakeExpense);
      this.createBarChart();
      this.createCakeMonthlyChart();
    });
  }

  sumCake(type: 'INCOME' | 'EXPENSE') {
    return this.transactions
      .filter(
        t =>
          (t.category?.name || '').toLowerCase() === 'cake' &&
          t.type === type
      )
      .reduce((sum, t) => sum + t.amount, 0);
  }

  /* 🎂 Cake Income vs Expense */
  createPieChart(income: number, expense: number) {
    if (this.pieChart) this.pieChart.destroy();

    this.pieChart = new Chart(this.pieCanvas.nativeElement, {
      type: 'pie',
      data: {
        labels: ['Cake Income', 'Cake Expense'],
        datasets: [{
          data: [income, expense],
          backgroundColor: ['#4caf50', '#f44336']
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'bottom' },
          title: { display: true, text: 'Cake Income vs Expense' }
        }
      }
    });
  }

  /* 📊 Monthly Income vs Expense */
  createBarChart() {
    const monthlyIncome = Array(12).fill(0);
    const monthlyExpense = Array(12).fill(0);

    this.transactions.forEach(t => {
      if ((t.category?.name || '').toLowerCase() !== 'cake') return;

      const month = new Date(t.date).getMonth();
      if (t.type === 'INCOME') monthlyIncome[month] += t.amount;
      else monthlyExpense[month] += t.amount;
    });

    if (this.barChart) this.barChart.destroy();

    this.barChart = new Chart(this.barCanvas.nativeElement, {
      type: 'bar',
      data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
        datasets: [
          { label: 'Income', data: monthlyIncome, backgroundColor: '#4caf50' },
          { label: 'Expense', data: monthlyExpense, backgroundColor: '#f44336' }
        ]
      },
      options: {
        responsive: true,
        plugins: { legend: { position: 'bottom' } },
        scales: { y: { beginAtZero: true } }
      }
    });
  }

  /* 📈 Cake Monthly Income Trend */
  createCakeMonthlyChart() {
    const cakeMonthly = Array(12).fill(0);

    this.transactions.forEach(t => {
      if (
        t.type === 'INCOME' &&
        (t.category?.name || '').toLowerCase() === 'cake'
      ) {
        const month = new Date(t.date).getMonth();
        cakeMonthly[month] += t.amount;
      }
    });

    if (this.cakeChart) this.cakeChart.destroy();

    this.cakeChart = new Chart(this.cakeCanvas.nativeElement, {
      type: 'line',
      data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
        datasets: [{
          label: 'Cake Income',
          data: cakeMonthly,
          borderColor: '#ff66b2',
          backgroundColor: '#ff66b2',
          fill: false
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { position: 'bottom' } },
        scales: { y: { beginAtZero: true } }
      }
    });
  }
}

