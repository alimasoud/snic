import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, of, delay, throwError, catchError, map } from 'rxjs';
import { Policy, CreatePolicyRequest, UpdatePolicyRequest } from '../models/policy.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PolicyService {
  private apiUrl = environment.apiUrl;


  constructor(private http: HttpClient) { }

  private handleError(error: HttpErrorResponse): Observable<never> {
    console.error('API Error:', error);
    return throwError(() => new Error(error.message || 'Server error'));
  }

  // Get all policies
  getPolicies(): Observable<Policy[]> {
    return this.http.get<{ data: Policy[] }>(`${this.apiUrl}/policies`).pipe(
      map(response => {

        const policies = response.data;

        console.log(response);
        if (policies && policies.length > 0) {
          return policies;
        } else {
          throw new Error("No policies found");
        }
      }),
    );
  }

  // Get policy by ID
  getUserPolicies(userId: number): Observable<Policy[]> {
    return this.http.get<{ data: Policy[] }>(`${this.apiUrl}/Policies/by-user/${userId}`).pipe(
      map(response => {
        const policies = response.data;
        console.log(response);
        if (policies && policies.length > 0) {
          return policies;
        } else {
          throw new Error("No policies found for user");
        }
      }),
      catchError(this.handleError)
    );
  }

  getPolicy(id: string): Observable<Policy> {
    return this.http.get<Policy>(`${this.apiUrl}/policies/${id}`).pipe(
      catchError(() => {
        return throwError(() => new Error('Policy not found'));
      })
    );
  }

  // Create new policy
  createPolicy(policyData: CreatePolicyRequest): Observable<Policy> {
    return this.http.post<{ success: boolean, data?: Policy, message?: string }>(`${this.apiUrl}/policies`, policyData).pipe(
      map(response => {
        console.log(response);
        if (response.success && response.data) {
          return response.data;
        } else {
          throw new Error(response.message || 'Failed to create policy');
        }
      }),
      catchError(this.handleError)
    );
  }

  // Update policy
  updatePolicy(id: string, policyData: UpdatePolicyRequest): Observable<Policy> {
    return this.http.put<{ success: boolean, data?: Policy, message?: string }>(`${this.apiUrl}/policies/${id}`, policyData).pipe(
      map(response => {
        if (response.success && response.data) {
          return response.data;
        } else {
          throw new Error(response.message || 'Failed to update policy');
        }
      }),
      catchError(this.handleError)
    );
  }

  // Delete policy
  deletePolicy(id: string): Observable<boolean> {
    return this.http.delete<{ success: boolean, message?: string }>(`${this.apiUrl}/policies/${id}`).pipe(
      map(response => {
        if (response.success) {
          return true;
        } else {
          throw new Error(response.message || 'Failed to delete policy');
        }
      }),
      catchError(this.handleError)
    );
  }
}
