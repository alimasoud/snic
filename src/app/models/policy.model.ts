export interface Policy {
  id: string;
  policyNumber: string;
  HolderName: string;
  StartDate: string;
  EndDate: string;
  CoverageAmount: number;
  Premium: number;
  Status: string;
  CreatedAt: string;
  UpdatedAt: string;
  UserId: number;
}

export interface CreatePolicyRequest {
  policyHolderName: string;
  policyHolderEmail: string;
  policyHolderPhone: string;
  productId: string;
  startDate: string;
  endDate: string;
  premiumAmount: number;
  coverageAmount: number;
}

export interface UpdatePolicyRequest extends Partial<CreatePolicyRequest> {
  status?: 'active' | 'expired' | 'cancelled' | 'pending';
}
