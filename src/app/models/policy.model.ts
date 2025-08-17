export interface Policy {
  id: string;
  policyNumber: string;
  HolderName: string;
  startDate: string;
  endDate: string;
  CoverageAmount: number;
  premium: number;
  Status: string;
  CreatedAt: string;
  UpdatedAt: string;
  userId: number;
  productId?: number;
}

export interface CreatePolicyRequest {
  policyNumber: string;
  HolderName: string;
  StartDate: string;
  EndDate: string;
  CoverageAmount: number;
  Premium: number;
  UserId: number;
  ProductId?: number;
}

export interface UpdatePolicyRequest extends Partial<CreatePolicyRequest> {
  Status?: 'active' | 'expired' | 'cancelled' | 'pending';
}
