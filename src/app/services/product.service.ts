import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, catchError, map } from 'rxjs';
import { Product, CreateProductRequest, UpdateProductRequest } from '../models/product.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  private handleError(error: HttpErrorResponse): Observable<never> {
    console.error('API Error:', error);
    return throwError(() => new Error(error.message || 'Server error'));
  }

  // Get all products
  getProducts(): Observable<Product[]> {
    return this.http.get<{success: boolean, data: Product[], message?: string}>(`${this.apiUrl}/Products`).pipe(
      map(response => {
        if (response.success && response.data) {
          console.log(response.data);
          return response.data;
        } else {
          throw new Error(response.message || 'Failed to retrieve products');
        }
      }),
      catchError(this.handleError)
    );
  }

  // Get active products only
  getActiveProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/products/`).pipe(
      catchError(this.handleError)
    );
  }

  // Get product by ID
  getProduct(id: string | number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/products/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  // Create new product
  createProduct(productData: CreateProductRequest): Observable<Product> {
    return this.http.post<Product>(`${this.apiUrl}/products`, productData).pipe(
      catchError(this.handleError)
    );
  }

  // Update product
  updateProduct(id: string | number, productData: UpdateProductRequest): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/products/${id}`, productData).pipe(
      catchError(this.handleError)
    );
  }

  // Delete product
  deleteProduct(id: string | number): Observable<boolean> {
    return this.http.delete<boolean>(`${this.apiUrl}/products/${id}`).pipe(
      catchError(this.handleError)
    );
  }
}
