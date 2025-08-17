import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { HeaderComponent } from '../../../components/header/header.component';
import { FooterComponent } from '../../../components/footer/footer.component';
import { PolicyService } from '../../../services/policy.service';
import { ProductService } from '../../../services/product.service';
import { Policy } from '../../../models/policy.model';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-policy-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent],
  templateUrl: './policy-detail.component.html',
  styleUrl: './policy-detail.component.css'
})
export class PolicyDetailComponent implements OnInit {
  policy: Policy | null = null;
  product: Product | null = null;
  loading = false;
  error = '';

  constructor(
    private policyService: PolicyService,
    private productService: ProductService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    const policyId = this.route.snapshot.paramMap.get('id');
    if (policyId) {
      this.loadPolicy(policyId);
    }
  }

  loadPolicy(id: string) {
    this.loading = true;
    this.error = '';

    this.policyService.getPolicy(id).subscribe({
      next: (policy) => {
        this.policy = policy;
        // this.loadProduct(policy.productId);
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load policy details. Please try again.';
        this.loading = false;
        console.error('Error loading policy:', error);
      }
    });
  }

  loadProduct(productId: string) {
    this.productService.getProduct(productId).subscribe({
      next: (product) => {
        this.product = product;
      },
      error: (error) => {
        console.error('Error loading product:', error);
      }
    });
  }

  getPolicyDuration(): number {
    if (!this.policy) return 0;
    
    const startDate = new Date(this.policy.startDate);
    const endDate = new Date(this.policy.endDate);
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  getDaysRemaining(): number | null {
    if (!this.policy || this.policy.Status === 'expired' || this.policy.Status === 'cancelled') {
      return null;
    }

    const today = new Date();
    const endDate = new Date(this.policy.endDate);
    const diffTime = endDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
}