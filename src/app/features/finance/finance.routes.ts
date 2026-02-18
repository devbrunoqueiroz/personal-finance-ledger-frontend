import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./pages/dashboard/dashboard.page')
        .then(m => m.DashboardPage)
  },
  {
    path: 'transactions',
    loadComponent: () =>
      import('./pages/transactions/transactions.page')
        .then(m => m.TransactionsPage)
  },
  {
    path: 'categories',
    loadComponent: () =>
      import('./pages/categories/categories.page')
        .then(m => m.CategoriesPage)
  },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
];