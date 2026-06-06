import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let router: jasmine.SpyObj<Router>;

  beforeEach(() => {
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    TestBed.configureTestingModule({
      providers: [
        AuthService,
        { provide: Router, useValue: routerSpy },
      ]
    });

    service = TestBed.inject(AuthService);
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;

    // Clear storage before each test
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should initialize as unauthenticated when no stored user', () => {
    expect(service.isAuthenticated()).toBeFalse();
    expect(service.currentUser()).toBeNull();
  });

  it('should successfully login with valid credentials', (done) => {
    service.login({ email: 'demo@weather.com', password: 'demo123' }).subscribe({
      next: user => {
        expect(user.email).toBe('demo@weather.com');
        expect(user.name).toBe('Demo User');
        expect(user.token).toBeTruthy();
        done();
      },
      error: () => fail('Should not error')
    });
  });

  it('should fail login with invalid credentials', (done) => {
    service.login({ email: 'wrong@test.com', password: 'wrongpass' }).subscribe({
      next: () => fail('Should not succeed'),
      error: (err: Error) => {
        expect(err.message).toBe('Invalid email or password');
        done();
      }
    });
  });

  it('should set user and mark as authenticated', (done) => {
    service.login({ email: 'demo@weather.com', password: 'demo123' }).subscribe(user => {
      service.setUser(user);
      expect(service.isAuthenticated()).toBeTrue();
      expect(service.currentUser()).not.toBeNull();
      expect(service.currentUser()!.email).toBe('demo@weather.com');
      done();
    });
  });

  it('should persist user to localStorage', (done) => {
    service.login({ email: 'admin@weather.com', password: 'admin123' }).subscribe(user => {
      service.setUser(user);
      const stored = localStorage.getItem('weather_auth_user');
      expect(stored).not.toBeNull();
      const parsed = JSON.parse(stored!);
      expect(parsed.email).toBe('admin@weather.com');
      done();
    });
  });

  it('should logout and clear state', (done) => {
    service.login({ email: 'demo@weather.com', password: 'demo123' }).subscribe(user => {
      service.setUser(user);
      service.logout();
      expect(service.isAuthenticated()).toBeFalse();
      expect(service.currentUser()).toBeNull();
      expect(localStorage.getItem('weather_auth_user')).toBeNull();
      expect(router.navigate).toHaveBeenCalledWith(['/login']);
      done();
    });
  });
});
