import { Injectable } from '@angular/core';
import { WeatherApiService } from './weather-api.service';
import { WeatherStateService } from './weather-state.service';

@Injectable({
  providedIn: 'root'
})
export class WeatherFacadeService {

  constructor(
    private api: WeatherApiService,
    private state: WeatherStateService
  ) {}

  loadWeatherForCity(city: string): void {
    if (!city.trim()) return;
    this.state.setCity(city);
    this.state.setLoading(true);
    this.state.resetError();

    this.api.getWeatherByCity(city).subscribe({
      next: ({ current, forecast }) => {
        this.state.setCurrentWeather(current);
        this.state.setForecast(forecast);
        this.state.setLoading(false);
      },
      error: (err: Error) => {
        this.state.setError(err.message);
      }
    });
  }

  loadWeatherForLocation(): void {
    if (!navigator.geolocation) {
      this.loadWeatherForCity('Bengaluru');
      return;
    }

    this.state.setLoading(true);

    navigator.geolocation.getCurrentPosition(
      pos => {
        this.api.getWeatherByCoords(pos.coords.latitude, pos.coords.longitude).subscribe({
          next: ({ current, forecast }) => {
            this.state.setCurrentWeather(current);
            this.state.setForecast(forecast);
            this.state.setCity(current.city);
            this.state.setLoading(false);
          },
          error: (err: Error) => {
            this.state.setError(err.message);
          }
        });
      },
      () => {
        // Permission denied — fallback to default city
        this.loadWeatherForCity('Bengaluru');
      }
    );
  }

  retry(): void {
    this.state.resetError();
    this.loadWeatherForCity(this.state.city());
  }
}
