import { Injectable } from '@angular/core';
import { Observable, of, delay, throwError } from 'rxjs';
import { Product, CreateProductRequest, UpdateProductRequest } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    {
      id: '1',
      name: 'Group Medical Insurance',
      description: 'Comprehensive medical insurance for employees and their families',
      category: 'medical',
      basePremium: 1000,
      maxCoverage: 100000,
      minCoverage: 10000,
      features: ['Inpatient Coverage', 'Outpatient Benefits', 'Pharmacy Coverage', 'Emergency Services'],
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    },
    {
      id: '2',
      name: 'Motor Insurance',
      description: 'Complete motor vehicle insurance coverage',
      category: 'motor',
      basePremium: 600,
      maxCoverage: 50000,
      minCoverage: 5000,
      features: ['Third Party Liability', 'Comprehensive Coverage', 'Roadside Assistance', 'Replacement Vehicle'],
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    },
    {
      id: '3',
      name: 'Life Insurance',
      description: 'Term life insurance with flexible coverage options',
      category: 'life',
      basePremium: 500,
      maxCoverage: 500000,
      minCoverage: 50000,
      features: ['Death Benefit', 'Terminal Illness Cover', 'Accidental Death', 'Premium Waiver'],
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    }
  ];

  constructor() { }

  // Get all products
  getProducts(): Observable<Product[]> {
    return of(this.products).pipe(delay(500));
  }

  // Get active products only
  getActiveProducts(): Observable<Product[]> {
    const activeProducts = this.products.filter(p => p.isActive);
    return of(activeProducts).pipe(delay(300));
  }

  // Get product by ID
  getProduct(id: string): Observable<Product> {
    const product = this.products.find(p => p.id === id);
    if (product) {
      return of(product).pipe(delay(300));
    }
    return throwError(() => new Error('Product not found'));
  }

  // Create new product
  createProduct(productData: CreateProductRequest): Observable<Product> {
    const newProduct: Product = {
      id: (this.products.length + 1).toString(),
      ...productData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    this.products.push(newProduct);
    return of(newProduct).pipe(delay(800));
  }

  // Update product
  updateProduct(id: string, productData: UpdateProductRequest): Observable<Product> {
    const index = this.products.findIndex(p => p.id === id);
    if (index !== -1) {
      this.products[index] = {
        ...this.products[index],
        ...productData,
        updatedAt: new Date().toISOString()
      };
      return of(this.products[index]).pipe(delay(600));
    }
    return throwError(() => new Error('Product not found'));
  }

  // Delete product
  deleteProduct(id: string): Observable<boolean> {
    const index = this.products.findIndex(p => p.id === id);
    if (index !== -1) {
      this.products.splice(index, 1);
      return of(true).pipe(delay(400));
    }
    return throwError(() => new Error('Product not found'));
  }
}
