import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { PolicyListComponent } from './pages/policies/policy-list/policy-list.component';
import { PolicyFormComponent } from './pages/policies/policy-form/policy-form.component';
import { PolicyDetailComponent } from './pages/policies/policy-detail/policy-detail.component';
import { ProductListComponent } from './pages/products/product-list/product-list.component';
import { ProductFormComponent } from './pages/products/product-form/product-form.component';
import { ProductDetailComponent } from './pages/products/product-detail/product-detail.component';
import { ProductCatalogComponent } from './pages/products/product-catalog/product-catalog.component';
import { MyPoliciesComponent } from './pages/policies/my-policies/my-policies.component';

import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'catalog', component: ProductCatalogComponent },
  {
    path: 'my-policies',
    component: MyPoliciesComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'policies',
    component: PolicyListComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'policies/create',
    component: PolicyFormComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'policies/:id',
    component: PolicyDetailComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'policies/:id/edit',
    component: PolicyFormComponent,
    canActivate: [AuthGuard]
  },

  // Protected Product Routes
  {
    path: 'products',
    component: ProductListComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'products/create',
    component: ProductFormComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'products/:id',
    component: ProductDetailComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'products/:id/edit',
    component: ProductFormComponent,
    canActivate: [AuthGuard]
  },

  { path: '**', redirectTo: '/home' }
];
