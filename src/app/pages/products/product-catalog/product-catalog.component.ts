import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../../../components/header/header.component';
import { FooterComponent } from '../../../components/footer/footer.component';
import { ProductService } from '../../../services/product.service';
import { PolicyService } from '../../../services/policy.service';
import { AuthService } from '../../../services/auth.service';
import { Product } from '../../../models/product.model';
import { CreatePolicyRequest } from '../../../models/policy.model';

@Component({
  selector: 'app-product-catalog',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule, HeaderComponent, FooterComponent],
  templateUrl: './product-catalog.component.html',
  styleUrl: './product-catalog.component.css'
})
export class ProductCatalogComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  selectedProduct: Product | null = null;
  loading = false;
  error = '';

  // Filter properties
  searchTerm = '';

  // Policy form
  policyForm: FormGroup;
  showPolicyForm = false;
  submittingPolicy = false;
  policySuccess = false;
  policyError = '';

  constructor(
    private productService: ProductService,
    private policyService: PolicyService,
    private authService: AuthService,
    private formBuilder: FormBuilder
  ) {
    // Get current user ID from auth service
    const currentUserId = this.authService.getUserId() || 1;
    
    this.policyForm = this.formBuilder.group({
      policyNumber: [''],
      HolderName: ['', [Validators.required, Validators.minLength(2)]],
      StartDate: ['', Validators.required],
      EndDate: ['', Validators.required],
      Premium: ['', [Validators.required, Validators.min(1)]],
      CoverageAmount: ['', [Validators.required, Validators.min(1000), Validators.max(100000)]],
      UserId: [currentUserId, [Validators.required, Validators.min(1)]],
      Status: ['pending']
    });
  }

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.loading = true;
    this.error = '';

    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.filteredProducts = products;
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load products. Please try again.';
        this.loading = false;
        console.error('Error loading products:', error);
      }
    });
  }

  filterProducts() {
    this.filteredProducts = this.products.filter(product => {
      const matchesSearch = !this.searchTerm ||
        product.name.toLowerCase().includes(this.searchTerm.toLowerCase());

      return matchesSearch;
    });
  }

  selectProduct(product: Product) {
    this.selectedProduct = product;
    this.showPolicyForm = true;
    this.policySuccess = false;
    this.policyError = '';

    // Set default dates
    const today = new Date();
    const nextYear = new Date(today.getFullYear() + 1, today.getMonth(), today.getDate());

    // Get current user ID
    const currentUserId = this.authService.getUserId() || 1;
    
    // Set coverage amount limits based on product
    this.policyForm.patchValue({
      CoverageAmount: 10000, 
      Premium: product.price,
      StartDate: today.toISOString().split('T')[0],
      EndDate: nextYear.toISOString().split('T')[0],
      UserId: currentUserId
    });

    // Update validators for coverage amount
    const coverageControl = this.policyForm.get('CoverageAmount');
    if (coverageControl) {
      coverageControl.setValidators([
        Validators.required,
        Validators.min(1000),
        Validators.max(100000)
      ]);
      coverageControl.updateValueAndValidity();
    }
  }

  closePolicyForm() {
    this.showPolicyForm = false;
    this.selectedProduct = null;
    this.policyForm.reset();
    this.policySuccess = false;
    this.policyError = '';
  }

  onCoverageAmountChange() {
    if (this.selectedProduct) {
      const coverageAmount = this.policyForm.get('CoverageAmount')?.value;
      if (coverageAmount) {
        // Calculate premium based on coverage (simple calculation)
        const coverageRatio = coverageAmount / 100000; // Max coverage of 100,000
        const calculatedPremium = Math.round(this.selectedProduct.price * (0.5 + coverageRatio * 0.5));
        this.policyForm.patchValue({ Premium: calculatedPremium });
      }
    }
  }

  submitPolicy() {
    if (this.policyForm.valid && this.selectedProduct) {
      this.submittingPolicy = true;
      this.policyError = '';

      const policyData: CreatePolicyRequest = {
        ...this.policyForm.value,
        policyNumber: this.policyForm.value.policyNumber || `POL-${Date.now()}`,
        ProductId: this.selectedProduct.id
      };

      this.policyService.createPolicy(policyData).subscribe({
        next: (policy) => {
          this.submittingPolicy = false;
          this.policySuccess = true;
          this.policyForm.reset();
          setTimeout(() => {
            this.closePolicyForm();
          }, 3000);
        },
        error: (error) => {
          this.submittingPolicy = false;
          this.policyError = 'Failed to create policy. Please try again.';
          console.error('Error creating policy:', error);
        }
      });
    } else {
      Object.keys(this.policyForm.controls).forEach(key => {
        this.policyForm.get(key)?.markAsTouched();
      });
    }
  }

  getFieldError(fieldName: string): string {
    const field = this.policyForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) return `${fieldName} is required`;
      if (field.errors['email']) return 'Please enter a valid email';
      if (field.errors['pattern']) return 'Please enter a valid phone number';
      if (field.errors['minlength']) return `${fieldName} must be at least ${field.errors['minlength'].requiredLength} characters`;
      if (field.errors['min']) return `Minimum value is ${field.errors['min'].min}`;
      if (field.errors['max']) return `Maximum value is ${field.errors['max'].max}`;
    }
    return '';
  }
}
