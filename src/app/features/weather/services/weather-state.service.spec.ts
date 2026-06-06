import { TestBed } from '@angular/core/testing';
import { WeatherStateService } from './weather-state.service';
import { WeatherData, ForecastData } from '../../../shared/models/weather.models';

const mockWeather: WeatherData = {
  city: 'Bengaluru',
  country: 'IN',
  temperature: 28,
  feelsLike: 30,
  humidity: 65,
  windSpeed: 15,
  windDirection: 90,
  description: 'partly cloudy',
  icon: '02d',
  condition: 'clouds',
  pressure: 1012,
  visibility: 10,
  sunrise: 1700000000,
  sunset: 1700050000,
  timezone: 19800,
  timestamp: 1700020000,
};

const mockForecast: ForecastData = {
  city: 'Bengaluru',
  country: 'IN',
  days: [],
  upcomingAverage: 27,
};

describe('WeatherStateService', () => {
  let service: WeatherStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WeatherStateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should initialize with default state', () => {
    expect(service.loading()).toBeFalse();
    expect(service.error()).toBeNull();
    expect(service.currentWeather()).toBeNull();
    expect(service.forecast()).toBeNull();
    expect(service.city()).toBe('Bengaluru');
    expect(service.hasData()).toBeFalse();
  });

  it('should set loading state', () => {
    service.setLoading(true);
    expect(service.loading()).toBeTrue();
    service.setLoading(false);
    expect(service.loading()).toBeFalse();
  });

  it('should set error and stop loading', () => {
    service.setLoading(true);
    service.setError('Something went wrong');
    expect(service.error()).toBe('Something went wrong');
    expect(service.loading()).toBeFalse();
    expect(service.isError()).toBeTrue();
  });

  it('should reset error', () => {
    service.setError('Error message');
    service.resetError();
    expect(service.error()).toBeNull();
    expect(service.isError()).toBeFalse();
  });

  it('should set current weather and clear error', () => {
    service.setError('old error');
    service.setCurrentWeather(mockWeather);
    expect(service.currentWeather()).toEqual(mockWeather);
    expect(service.error()).toBeNull();
  });

  it('should set forecast data', () => {
    service.setForecast(mockForecast);
    expect(service.forecast()).toEqual(mockForecast);
  });

  it('should compute hasData correctly', () => {
    expect(service.hasData()).toBeFalse();
    service.setCurrentWeather(mockWeather);
    expect(service.hasData()).toBeFalse(); // still needs forecast
    service.setForecast(mockForecast);
    expect(service.hasData()).toBeTrue();
  });

  it('should return correct weather condition class', () => {
    service.setCurrentWeather({ ...mockWeather, condition: 'clear' });
    expect(service.weatherConditionClass()).toBe('weather-gradient-clear');

    service.setCurrentWeather({ ...mockWeather, condition: 'rain' });
    expect(service.weatherConditionClass()).toBe('weather-gradient-rain');

    service.setCurrentWeather({ ...mockWeather, condition: 'thunderstorm' });
    expect(service.weatherConditionClass()).toBe('weather-gradient-thunderstorm');
  });

  it('should update city', () => {
    service.setCity('Mumbai');
    expect(service.city()).toBe('Mumbai');
  });

  it('should return correct snapshot', () => {
    service.setCurrentWeather(mockWeather);
    service.setForecast(mockForecast);
    service.setCity('Bengaluru');

    const snapshot = service.getSnapshot();
    expect(snapshot.currentWeather).toEqual(mockWeather);
    expect(snapshot.forecast).toEqual(mockForecast);
    expect(snapshot.city).toBe('Bengaluru');
    expect(snapshot.loading).toBeFalse();
    expect(snapshot.error).toBeNull();
  });
});
