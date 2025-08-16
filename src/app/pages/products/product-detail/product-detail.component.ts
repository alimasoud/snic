import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { HeaderComponent } from '../../../components/header/header.component';
import { FooterComponent } from '../../../components/footer/footer.component';
import { ProductService } from '../../../services/product.service';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  loading = false;
  error = '';

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    const productId = this.route.snapshot.paramMap.get('id');
    if (productId) {
      this.loadProduct(productId);
    }
  }

  loadProduct(id: string) {
    this.loading = true;
    this.error = '';

    this.productService.getProduct(id).subscribe({
      next: (product) => {
        this.product = product;
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load product details. Please try again.';
        this.loading = false;
        console.error('Error loading product:', error);
      }
    });
  }

  calculatePremiumRate(): number {
    if (!this.product || this.product.price === 0) return 0;
    
    // Simple rate calculation based on price
    const rate = (this.product.price / 1000) * 100;
    return Math.round(rate * 100) / 100; // Round to 2 decimal places
  }

  getCoverageRange(): number {
    // Fixed coverage range since we don't have min/max coverage anymore
    return 99000; // 100,000 - 1,000
  }

  getCoverageMultiplier(): number {
    // Fixed multiplier since we don't have min/max coverage anymore
    return 100; // 100,000 / 1,000
  }
}