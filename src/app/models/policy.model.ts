export interface Policy {
  id: string;
  policyNumber: string;
  policyHolderName: string;
  policyHolderEmail: string;
  policyHolderPhone: string;
  productId: string;
  productName?: string;
  startDate: string;
  endDate: string;
  premiumAmount: number;
  coverageAmount: number;
  status: 'active' | 'expired' | 'cancelled' | 'pending';
  createdAt: string;
  updatedAt: string;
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
