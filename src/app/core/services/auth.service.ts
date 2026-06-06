import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of, throwError, delay } from 'rxjs';
import { LoginCredentials, User } from '../../shared/models/weather.models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly STORAGE_KEY = 'weather_auth_user';

  // Reactive signal for current user
  currentUser = signal<User | null>(this.loadUserFromStorage());
  isAuthenticated = signal<boolean>(!!this.loadUserFromStorage());

  // Demo credentials (in real app, use a real backend)
  private readonly DEMO_USERS = [
    { email: 'demo@weather.com', password: 'demo123', name: 'Demo User' },
    { email: 'admin@weather.com', password: 'admin123', name: 'Admin User' },
  ];

  constructor(private router: Router) {}

  login(credentials: LoginCredentials): Observable<User> {
    const match = this.DEMO_USERS.find(
      u => u.email === credentials.email && u.password === credentials.password
    );

    if (!match) {
      return throwError(() => new Error('Invalid email or password'));
    }

    const user: User = {
      id: crypto.randomUUID(),
      email: match.email,
      name: match.name,
      token: btoa(`${match.email}:${Date.now()}`),
    };

    return of(user).pipe(delay(800)); // Simulate API delay
  }

  setUser(user: User): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
    this.currentUser.set(user);
    this.isAuthenticated.set(true);
  }

  logout(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    this.currentUser.set(null);
    this.isAuthenticated.set(false);
    this.router.navigate(['/login']);
  }

  private loadUserFromStorage(): User | null {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  }
}
