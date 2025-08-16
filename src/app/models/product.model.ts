export interface Product {
  id: number;
  name: string;
  price: number;
  isActive: boolean;
  createdByUserId: number;
  createdByUsername: string;
  createdAt: string;
  updatedAt: string | null;
}

export interface CreateProductRequest {
  name: string;
  price: number;
  isActive: boolean;
}

export interface UpdateProductRequest extends Partial<CreateProductRequest> {}
