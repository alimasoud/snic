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
    if (!this.product || this.product.maxCoverage === 0) return 0;
    
    const rate = (this.product.basePremium / this.product.maxCoverage) * 100;
    return Math.round(rate * 100) / 100; // Round to 2 decimal places
  }

  getCoverageRange(): number {
    if (!this.product) return 0;
    return this.product.maxCoverage - this.product.minCoverage;
  }

  getCoverageMultiplier(): number {
    if (!this.product || this.product.minCoverage === 0) return 0;
    
    const multiplier = this.product.maxCoverage / this.product.minCoverage;
    return Math.round(multiplier * 10) / 10; // Round to 1 decimal place
  }
}