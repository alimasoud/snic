export interface Product {
  id: string;
  name: string;
  description: string;
  category: 'medical' | 'life' | 'motor' | 'property';
  basePremium: number;
  maxCoverage: number;
  minCoverage: number;
  features: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProductRequest {
  name: string;
  description: string;
  category: 'medical' | 'life' | 'motor' | 'property';
  basePremium: number;
  maxCoverage: number;
  minCoverage: number;
  features: string[];
  isActive: boolean;
}

export interface UpdateProductRequest extends Partial<CreateProductRequest> {}
