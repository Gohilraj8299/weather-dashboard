import { Injectable, signal, computed } from '@angular/core';
import {
  WeatherData,
  ForecastData,
  WeatherState,
} from '../../../shared/models/weather.models';

@Injectable({
  providedIn: 'root'
})
export class WeatherStateService {
  // Reactive signals for state management
  private _loading = signal<boolean>(false);
  private _error = signal<string | null>(null);
  private _currentWeather = signal<WeatherData | null>(null);
  private _forecast = signal<ForecastData | null>(null);
  private _city = signal<string>('Bengaluru');

  // Public readonly computed signals
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();
  readonly currentWeather = this._currentWeather.asReadonly();
  readonly forecast = this._forecast.asReadonly();
  readonly city = this._city.asReadonly();

  // Computed state
  readonly hasData = computed(() =>
    this._currentWeather() !== null && this._forecast() !== null
  );

  readonly isError = computed(() => this._error() !== null);

  readonly weatherConditionClass = computed(() => {
    const weather = this._currentWeather();
    if (!weather) return 'weather-gradient-clear';
    switch (weather.condition) {
      case 'clear': return 'weather-gradient-clear';
      case 'clouds': return 'weather-gradient-cloudy';
      case 'rain':
      case 'drizzle': return 'weather-gradient-rain';
      case 'thunderstorm': return 'weather-gradient-thunderstorm';
      case 'snow': return 'weather-gradient-snow';
      default: return 'weather-gradient-clear';
    }
  });

  setLoading(value: boolean): void {
    this._loading.set(value);
  }

  setError(message: string | null): void {
    this._error.set(message);
    if (message) this._loading.set(false);
  }

  setCurrentWeather(data: WeatherData): void {
    this._currentWeather.set(data);
    this._error.set(null);
  }

  setForecast(data: ForecastData): void {
    this._forecast.set(data);
  }

  setCity(city: string): void {
    this._city.set(city);
  }

  resetError(): void {
    this._error.set(null);
  }

  getSnapshot(): WeatherState {
    return {
      currentWeather: this._currentWeather(),
      forecast: this._forecast(),
      loading: this._loading(),
      error: this._error(),
      city: this._city(),
    };
  }
}
