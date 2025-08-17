import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../../../components/header/header.component';
import { FooterComponent } from '../../../components/footer/footer.component';
import { PolicyService } from '../../../services/policy.service';
import { ProductService } from '../../../services/product.service';
import { AuthService } from '../../../services/auth.service';
import { Policy } from '../../../models/policy.model';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-my-policies',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HeaderComponent, FooterComponent],
  templateUrl: './my-policies.component.html',
  styleUrl: './my-policies.component.css'
})
export class MyPoliciesComponent implements OnInit {
  policies: Policy[] = [];
  filteredPolicies: Policy[] = [];
  products: Product[] = [];
  loading = false;
  error = '';
  currentUserId: number | null = null;

  // Filter properties
  searchTerm = '';
  statusFilter = '';
  productFilter = '';

  constructor(
    private policyService: PolicyService,
    private productService: ProductService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.currentUserId = this.authService.getUserId();
    console.log(this.currentUserId);
    if (this.currentUserId) {
      this.loadPolicies();
      this.loadProducts();
    } else {
      this.error = 'User not authenticated. Please log in.';
    }
  }

  loadPolicies() {
    this.loading = true;
    this.error = '';
    
    this.policyService.getUserPolicies(this.currentUserId!).subscribe({
      next: (policies) => {
        this.policies = policies;
        this.filteredPolicies = this.policies;
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load policies. Please try again.';
        this.loading = false;
        console.error('Error loading policies:', error);
      }
    });
  }

  loadProducts() {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
      },
      error: (error) => {
        console.error('Error loading products:', error);
      }
    });
  }

  filterPolicies() {
    this.filteredPolicies = this.policies.filter(policy => {
      const matchesSearch = !this.searchTerm || 
        policy.policyNumber.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        policy.HolderName.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesStatus = !this.statusFilter || policy.Status === this.statusFilter;
      
      const matchesProduct = !this.productFilter || (policy.productId && policy.productId.toString() === this.productFilter);
      
      return matchesSearch && matchesStatus && matchesProduct;
    });
  }

  getProductName(productId: number | undefined): string {
    if (!productId) return 'N/A';
    const product = this.products.find(p => p.id === productId);
    return product ? product.name : 'Unknown Product';
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'expired':
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }
}
