import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { HeaderComponent } from '../../../components/header/header.component';
import { FooterComponent } from '../../../components/footer/footer.component';
import { ProductService } from '../../../services/product.service';
import { Product, CreateProductRequest, UpdateProductRequest } from '../../../models/product.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HeaderComponent, FooterComponent],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.css'
})
export class ProductFormComponent implements OnInit {
  isEditMode = false;
  productId: string | null = null;
  loading = false;
  error = '';

  formData: any = {
    name: '',
    description: '',
    category: '',
    basePremium: 0,
    maxCoverage: 0,
    minCoverage: 0,
    features: [''],
    isActive: true
  };

  constructor(
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    // Check if we're in edit mode
    this.productId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!this.productId;
    
    if (this.isEditMode && this.productId) {
      this.loadProduct(this.productId);
    }
  }

  loadProduct(id: string) {
    this.loading = true;
    this.error = '';
    
    this.productService.getProduct(id).subscribe({
      next: (product) => {
        this.formData = {
          name: product.name,
          description: product.description,
          category: product.category,
          basePremium: product.basePremium,
          maxCoverage: product.maxCoverage,
          minCoverage: product.minCoverage,
          features: [...product.features, ''], // Add empty field for new feature
          isActive: product.isActive
        };
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load product. Please try again.';
        this.loading = false;
        console.error('Error loading product:', error);
      }
    });
  }

  addFeature() {
    this.formData.features.push('');
  }

  removeFeature(index: number) {
    if (this.formData.features.length > 1) {
      this.formData.features.splice(index, 1);
    }
  }

  onSubmit() {
    if (this.loading) return;

    this.loading = true;
    this.error = '';

    // Filter out empty features
    const features = this.formData.features.filter((feature: string) => feature.trim() !== '');

    const request: CreateProductRequest | UpdateProductRequest = {
      name: this.formData.name,
      description: this.formData.description,
      category: this.formData.category,
      basePremium: Number(this.formData.basePremium),
      maxCoverage: Number(this.formData.maxCoverage),
      minCoverage: Number(this.formData.minCoverage),
      features: features,
      isActive: this.formData.isActive
    };

    const operation = this.isEditMode 
      ? this.productService.updateProduct(this.productId!, request as UpdateProductRequest)
      : this.productService.createProduct(request as CreateProductRequest);

    operation.subscribe({
      next: (product) => {
        this.loading = false;
        // Navigate back to product list with success message
        this.router.navigate(['/products'], { 
          queryParams: { 
            message: this.isEditMode ? 'Product updated successfully' : 'Product created successfully' 
          }
        });
      },
      error: (error) => {
        this.error = `Failed to ${this.isEditMode ? 'update' : 'create'} product. Please try again.`;
        this.loading = false;
        console.error('Error saving product:', error);
      }
    });
  }
}