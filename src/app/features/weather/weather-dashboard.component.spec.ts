import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { WeatherDashboardComponent } from './weather-dashboard.component';
import { WeatherStateService } from './services/weather-state.service';
import { WeatherFacadeService } from './services/weather-facade.service';
import { AuthService } from '../../core/services/auth.service';

describe('WeatherDashboardComponent', () => {
  let component: WeatherDashboardComponent;
  let fixture: ComponentFixture<WeatherDashboardComponent>;
  let stateService: jasmine.SpyObj<WeatherStateService>;
  let facadeService: jasmine.SpyObj<WeatherFacadeService>;

  beforeEach(async () => {
    const stateSpy = jasmine.createSpyObj('WeatherStateService', ['setLoading'], {
      loading: jasmine.createSpy().and.returnValue(false),
      error: jasmine.createSpy().and.returnValue(null),
      currentWeather: jasmine.createSpy().and.returnValue(null),
      forecast: jasmine.createSpy().and.returnValue(null),
      hasData: jasmine.createSpy().and.returnValue(false),
      isError: jasmine.createSpy().and.returnValue(false),
      city: jasmine.createSpy().and.returnValue('Bengaluru'),
    });

    const facadeSpy = jasmine.createSpyObj('WeatherFacadeService', [
      'loadWeatherForCity',
      'loadWeatherForLocation',
      'retry',
    ]);

    const authSpy = jasmine.createSpyObj('AuthService', ['logout'], {
      currentUser: jasmine.createSpy().and.returnValue({ name: 'Demo', email: 'demo@test.com' }),
      isAuthenticated: jasmine.createSpy().and.returnValue(true),
    });

    await TestBed.configureTestingModule({
      imports: [WeatherDashboardComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        { provide: WeatherStateService, useValue: stateSpy },
        { provide: WeatherFacadeService, useValue: facadeSpy },
        { provide: AuthService, useValue: authSpy },
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(WeatherDashboardComponent);
    component = fixture.componentInstance;
    stateService = TestBed.inject(WeatherStateService) as jasmine.SpyObj<WeatherStateService>;
    facadeService = TestBed.inject(WeatherFacadeService) as jasmine.SpyObj<WeatherFacadeService>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load weather on init', () => {
    expect(facadeService.loadWeatherForLocation).toHaveBeenCalled();
  });

  it('should call facade on city search', () => {
    component.onCitySearch('Mumbai');
    expect(facadeService.loadWeatherForCity).toHaveBeenCalledWith('Mumbai');
  });

  it('should call facade on locate', () => {
    component.onLocate();
    expect(facadeService.loadWeatherForLocation).toHaveBeenCalled();
  });

  it('should call facade retry on error retry', () => {
    component.onRetry();
    expect(facadeService.retry).toHaveBeenCalled();
  });
});
