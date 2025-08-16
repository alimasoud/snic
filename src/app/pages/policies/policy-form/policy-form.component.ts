import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { HeaderComponent } from '../../../components/header/header.component';
import { FooterComponent } from '../../../components/footer/footer.component';
import { PolicyService } from '../../../services/policy.service';
import { ProductService } from '../../../services/product.service';
import { Policy, CreatePolicyRequest, UpdatePolicyRequest } from '../../../models/policy.model';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-policy-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HeaderComponent, FooterComponent],
  templateUrl: './policy-form.component.html',
  styleUrl: './policy-form.component.css'
})
export class PolicyFormComponent implements OnInit {
  isEditMode = false;
  policyId: string | null = null;
  loading = false;
  error = '';

  products: Product[] = [];
  selectedProduct: Product | null = null;

  formData: any = {
    policyHolderName: '',
    policyHolderEmail: '',
    policyHolderPhone: '',
    productId: '',
    startDate: '',
    endDate: '',
    premiumAmount: 0,
    coverageAmount: 0,
    status: 'pending'
  };

  constructor(
    private policyService: PolicyService,
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.loadProducts();
    
    // Check if we're in edit mode
    this.policyId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!this.policyId;
    
    if (this.isEditMode && this.policyId) {
      this.loadPolicy(this.policyId);
    } else {
      // Set default dates for new policy
      const today = new Date();
      const nextYear = new Date(today.getFullYear() + 1, today.getMonth(), today.getDate());
      
      this.formData.startDate = today.toISOString().split('T')[0];
      this.formData.endDate = nextYear.toISOString().split('T')[0];
    }
  }

  loadProducts() {
    this.productService.getActiveProducts().subscribe({
      next: (products) => {
        this.products = products;
      },
      error: (error) => {
        console.error('Error loading products:', error);
      }
    });
  }

  loadPolicy(id: string) {
    this.loading = true;
    this.error = '';
    
    this.policyService.getPolicy(id).subscribe({
      next: (policy) => {
        this.formData = {
          policyHolderName: policy.HolderName,
          policyHolderEmail: '', // Not available in Policy model
          policyHolderPhone: '', // Not available in Policy model
          productId: '', // Not available in Policy model
          startDate: policy.StartDate,
          endDate: policy.EndDate,
          premiumAmount: policy.Premium,
          coverageAmount: policy.CoverageAmount,
          status: policy.Status
        };
        this.onProductChange(); // Set selected product
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load policy. Please try again.';
        this.loading = false;
        console.error('Error loading policy:', error);
      }
    });
  }

  onProductChange() {
    if (this.formData.productId) {
      this.selectedProduct = this.products.find(p => p.id === this.formData.productId) || null;
      
      // Set default premium based on product
      if (this.selectedProduct && !this.isEditMode) {
        this.formData.premiumAmount = this.selectedProduct.price;
      }
    } else {
      this.selectedProduct = null;
    }
  }

  onSubmit() {
    if (this.loading) return;

    this.loading = true;
    this.error = '';

    const request: CreatePolicyRequest | UpdatePolicyRequest = {
      policyHolderName: this.formData.policyHolderName,
      policyHolderEmail: this.formData.policyHolderEmail,
      policyHolderPhone: this.formData.policyHolderPhone,
      productId: this.formData.productId,
      startDate: this.formData.startDate,
      endDate: this.formData.endDate,
      premiumAmount: Number(this.formData.premiumAmount),
      coverageAmount: Number(this.formData.coverageAmount)
    };

    if (this.isEditMode) {
      (request as UpdatePolicyRequest).status = this.formData.status;
    }

    const operation = this.isEditMode 
      ? this.policyService.updatePolicy(this.policyId!, request as UpdatePolicyRequest)
      : this.policyService.createPolicy(request as CreatePolicyRequest);

    operation.subscribe({
      next: (policy) => {
        this.loading = false;
        // Navigate back to policy list with success message
        this.router.navigate(['/policies'], { 
          queryParams: { 
            message: this.isEditMode ? 'Policy updated successfully' : 'Policy created successfully' 
          }
        });
      },
      error: (error) => {
        this.error = `Failed to ${this.isEditMode ? 'update' : 'create'} policy. Please try again.`;
        this.loading = false;
        console.error('Error saving policy:', error);
      }
    });
  }
}