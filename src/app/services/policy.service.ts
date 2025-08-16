import { Injectable } from '@angular/core';
import { Observable, of, delay, throwError } from 'rxjs';
import { Policy, CreatePolicyRequest, UpdatePolicyRequest } from '../models/policy.model';

@Injectable({
  providedIn: 'root'
})
export class PolicyService {
  private policies: Policy[] = [
    {
      id: '1',
      policyNumber: 'POL-2024-001',
      policyHolderName: 'Ahmed Al-Mahmood',
      policyHolderEmail: 'ahmed@example.com',
      policyHolderPhone: '+973-1234-5678',
      productId: '1',
      productName: 'Group Medical Insurance',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      premiumAmount: 1200,
      coverageAmount: 50000,
      status: 'active',
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    },
    {
      id: '2',
      policyNumber: 'POL-2024-002',
      policyHolderName: 'Sara Al-Zahra',
      policyHolderEmail: 'sara@example.com',
      policyHolderPhone: '+973-9876-5432',
      productId: '2',
      productName: 'Motor Insurance',
      startDate: '2024-02-01',
      endDate: '2025-01-31',
      premiumAmount: 800,
      coverageAmount: 25000,
      status: 'active',
      createdAt: '2024-02-01T00:00:00Z',
      updatedAt: '2024-02-01T00:00:00Z'
    }
  ];

  constructor() { }

  // Get all policies
  getPolicies(): Observable<Policy[]> {
    return of(this.policies).pipe(delay(500));
  }

  // Get policy by ID
  getPolicy(id: string): Observable<Policy> {
    const policy = this.policies.find(p => p.id === id);
    if (policy) {
      return of(policy).pipe(delay(300));
    }
    return throwError(() => new Error('Policy not found'));
  }

  // Create new policy
  createPolicy(policyData: CreatePolicyRequest): Observable<Policy> {
    const newPolicy: Policy = {
      id: (this.policies.length + 1).toString(),
      policyNumber: `POL-2024-${String(this.policies.length + 1).padStart(3, '0')}`,
      ...policyData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    this.policies.push(newPolicy);
    return of(newPolicy).pipe(delay(800));
  }

  // Update policy
  updatePolicy(id: string, policyData: UpdatePolicyRequest): Observable<Policy> {
    const index = this.policies.findIndex(p => p.id === id);
    if (index !== -1) {
      this.policies[index] = {
        ...this.policies[index],
        ...policyData,
        updatedAt: new Date().toISOString()
      };
      return of(this.policies[index]).pipe(delay(600));
    }
    return throwError(() => new Error('Policy not found'));
  }

  // Delete policy
  deletePolicy(id: string): Observable<boolean> {
    const index = this.policies.findIndex(p => p.id === id);
    if (index !== -1) {
      this.policies.splice(index, 1);
      return of(true).pipe(delay(400));
    }
    return throwError(() => new Error('Policy not found'));
  }
}
