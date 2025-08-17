import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../../../components/header/header.component';
import { FooterComponent } from '../../../components/footer/footer.component';
import { PolicyService } from '../../../services/policy.service';
import { ProductService } from '../../../services/product.service';
import { Policy } from '../../../models/policy.model';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-policy-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HeaderComponent, FooterComponent],
  templateUrl: './policy-list.component.html',
  styleUrl: './policy-list.component.css'
})
export class PolicyListComponent implements OnInit {
  policies: Policy[] = [];
  filteredPolicies: Policy[] = [];
  products: Product[] = [];
  loading = false;
  error = '';

  // Filter properties
  searchTerm = '';
  statusFilter = '';
  productFilter = '';

  constructor(
    private policyService: PolicyService,
    private productService: ProductService
  ) {}

  ngOnInit() {
    this.loadPolicies();
    this.loadProducts();
  }

  loadPolicies() {
    this.loading = true;
    this.error = '';
    
    this.policyService.getPolicies().subscribe({
      next: (policies) => {
        this.policies = policies;
        this.filteredPolicies = policies;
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

  deletePolicy(policy: Policy) {
    if (confirm(`Are you sure you want to delete policy ${policy.policyNumber}?`)) {
      this.policyService.deletePolicy(policy.id).subscribe({
        next: () => {
          this.loadPolicies(); // Reload the list
        },
        error: (error) => {
          this.error = 'Failed to delete policy. Please try again.';
          console.error('Error deleting policy:', error);
        }
      });
    }
  }
}