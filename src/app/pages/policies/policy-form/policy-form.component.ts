import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { HeaderComponent } from '../../../components/header/header.component';
import { FooterComponent } from '../../../components/footer/footer.component';
import { PolicyService } from '../../../services/policy.service';
import { ProductService } from '../../../services/product.service';
import { AuthService } from '../../../services/auth.service';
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

  // Products removed since not needed in policy form

  formData: any = {
    policyNumber: '',
    HolderName: '',
    StartDate: '',
    EndDate: '',
    Premium: 1000,
    CoverageAmount: 10000,
    UserId: 1,
    ProductId: null,
    Status: 'pending'
  };

  products: Product[] = [];

  constructor(
    private policyService: PolicyService,
    private productService: ProductService,
    private authService: AuthService,
    public router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    // Set current user ID
    this.formData.UserId = this.authService.getUserId() || 1;
    
    // Load products for selection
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
      
      this.formData.StartDate = today.toISOString().split('T')[0];
      this.formData.EndDate = nextYear.toISOString().split('T')[0];
    }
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

  isFormValid(): boolean {
    return !!(
      this.formData.HolderName && 
      this.formData.StartDate && 
      this.formData.EndDate && 
      this.formData.Premium > 0 && 
      this.formData.CoverageAmount >= 1000 && 
      this.formData.CoverageAmount <= 100000 &&
      this.formData.UserId > 0 &&
      this.formData.ProductId
    );
  }



  loadPolicy(id: string) {
    this.loading = true;
    this.error = '';
    
    this.policyService.getPolicy(id).subscribe({
      next: (policy) => {
        this.formData = {
          policyNumber: policy.policyNumber,
          HolderName: policy.HolderName,
          StartDate: policy.startDate,
          EndDate: policy.endDate,
          Premium: policy.premium,
          CoverageAmount: policy.CoverageAmount,
          UserId: policy.userId,
          ProductId: policy.productId,
          Status: policy.Status
        };
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load policy. Please try again.';
        this.loading = false;
        console.error('Error loading policy:', error);
      }
    });
  }

  // Product selection removed since productId is not in the Policy model

  onSubmit() {
    if (this.loading) return;

    this.loading = true;
    this.error = '';
console.log(this.formData);
    const request: CreatePolicyRequest | UpdatePolicyRequest = {
      policyNumber: this.formData.policyNumber || `POL-${Date.now()}`,
      HolderName: this.formData.HolderName,
      StartDate: this.formData.StartDate,
      EndDate: this.formData.EndDate,
      Premium: Number(this.formData.Premium),
      CoverageAmount: Number(this.formData.CoverageAmount),
      UserId: this.formData.UserId || 1,
      ProductId: this.formData.ProductId
    };

    if (this.isEditMode) {
      (request as UpdatePolicyRequest).Status = this.formData.Status;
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