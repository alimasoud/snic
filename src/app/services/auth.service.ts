import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from '@angular/router';

export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private router: Router) {
    // Check if user is already logged in on service initialization
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      this.currentUserSubject.next(JSON.parse(storedUser));
    }
  }

  login(email: string, password: string): Promise<boolean> {
    return new Promise((resolve, reject) => {
      // Simulate API call
      setTimeout(() => {
        // Demo credentials
        if (email === 'demo@snic.com.bh' && password === 'demo123') {
          const user: User = {
            id: '1',
            email: email,
            name: 'Demo User',
            role: 'admin'
          };
          
          // Store user in localStorage and update subject
          localStorage.setItem('currentUser', JSON.stringify(user));
          localStorage.setItem('token', 'demo-jwt-token');
          this.currentUserSubject.next(user);
          
          resolve(true);
        } else {
          reject('Invalid credentials');
        }
      }, 1000);
    });
  }

  logout(): void {
    // Remove user from localStorage and update subject
    localStorage.removeItem('currentUser');
    localStorage.removeItem('token');
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('currentUser');
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
}