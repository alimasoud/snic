import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError, catchError, of, map } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';

export interface User {
  username: string;
  role: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  data: {
    username: string;
    token: string;
    role: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = environment.apiUrl;
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();
  

  constructor(private router: Router, private http: HttpClient) {
    // Check if user is already logged in on service initialization
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      this.currentUserSubject.next(JSON.parse(storedUser));
    }
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    console.error('Auth Error:', error);
    return throwError(() => new Error(error.error?.message || error.message || 'Authentication failed'));
  }

  login(username: string, password: string): Observable<boolean> {
    const loginData: LoginRequest = { username, password };
    
    return this.http.post<LoginResponse>(`${this.apiUrl}/auth/login`, loginData).pipe(
      map((response: LoginResponse) => {
        console.log(loginData);
        this.handleLoginSuccess(response);
        return true;
      }),
      catchError(() => {
        return of(false);
        // observer.error(new Error('Invalid username or password'));
      })
    );
  }

 

  private handleLoginSuccess(response: LoginResponse): void {
    // Store user in localStorage and update subject
    console.log(response);
    localStorage.setItem('currentUser', JSON.stringify(response.data.username));
    console.log(response.data.username); 
    localStorage.setItem('token', response.data.token);
    console.log(response.data.token);
    this.currentUserSubject.next(response.data as User);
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