import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, forkJoin, catchError, map, throwError } from 'rxjs';
import { environment } from '../../../../environments/environment';
import {
  WeatherData,
  ForecastData,
  ForecastDay,
  WeatherCondition,
  OpenWeatherCurrentResponse,
  OpenWeatherForecastResponse,
  OpenWeatherForecastItem,
} from '../../../shared/models/weather.models';

@Injectable({
  providedIn: 'root'
})
export class WeatherApiService {
  private readonly apiKey = environment.openWeatherApiKey;
  private readonly baseUrl = environment.openWeatherBaseUrl;

  constructor(private http: HttpClient) {}

  getWeatherByCity(city: string): Observable<{ current: WeatherData; forecast: ForecastData }> {
    const params = new HttpParams()
      .set('q', city)
      .set('appid', this.apiKey)
      .set('units', 'metric');

    const current$ = this.http.get<OpenWeatherCurrentResponse>(
      `${this.baseUrl}/weather`, { params }
    );
    const forecast$ = this.http.get<OpenWeatherForecastResponse>(
      `${this.baseUrl}/forecast`, { params }
    );

    return forkJoin({ current: current$, forecast: forecast$ }).pipe(
      map(({ current, forecast }) => ({
        current: this.mapCurrentWeather(current),
        forecast: this.mapForecast(forecast),
      })),
      catchError(err => {
        const message = err.status === 404
          ? `City "${city}" not found. Please check the spelling.`
          : err.status === 401
          ? 'Invalid API key. Please check your OpenWeatherMap API key.'
          : 'Failed to fetch weather data. Please try again.';
        return throwError(() => new Error(message));
      })
    );
  }

  getWeatherByCoords(lat: number, lon: number): Observable<{ current: WeatherData; forecast: ForecastData }> {
    const params = new HttpParams()
      .set('lat', lat.toString())
      .set('lon', lon.toString())
      .set('appid', this.apiKey)
      .set('units', 'metric');

    const current$ = this.http.get<OpenWeatherCurrentResponse>(
      `${this.baseUrl}/weather`, { params }
    );
    const forecast$ = this.http.get<OpenWeatherForecastResponse>(
      `${this.baseUrl}/forecast`, { params }
    );

    return forkJoin({ current: current$, forecast: forecast$ }).pipe(
      map(({ current, forecast }) => ({
        current: this.mapCurrentWeather(current),
        forecast: this.mapForecast(forecast),
      })),
      catchError(() => throwError(() => new Error('Failed to fetch weather for your location.')))
    );
  }

  private mapCurrentWeather(data: OpenWeatherCurrentResponse): WeatherData {
    return {
      city: data.name,
      country: data.sys.country,
      temperature: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      humidity: data.main.humidity,
      windSpeed: Math.round(data.wind.speed * 3.6), // m/s to km/h
      windDirection: data.wind.deg,
      description: data.weather[0]?.description || '',
      icon: data.weather[0]?.icon || '01d',
      condition: this.mapCondition(data.weather[0]?.main || ''),
      pressure: data.main.pressure,
      visibility: Math.round((data.visibility || 0) / 1000), // m to km
      sunrise: data.sys.sunrise,
      sunset: data.sys.sunset,
      timezone: data.timezone,
      timestamp: data.dt,
    };
  }

  private mapForecast(data: OpenWeatherForecastResponse): ForecastData {
    // Group forecast items by date
    const grouped = new Map<string, OpenWeatherForecastItem[]>();

    data.list.forEach(item => {
      const date = new Date(item.dt * 1000);
      const key = date.toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata' });
      if (!grouped.has(key)) grouped.set(key, []);
      grouped.get(key)!.push(item);
    });

    // Build day summaries (up to 7 days)
    const days: ForecastDay[] = [];
    const today = new Date().toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata' });

    for (const [dateKey, items] of grouped.entries()) {
      if (days.length >= 7) break;

      const temps = items.map(i => i.main.temp);
      const high = Math.round(Math.max(...temps));
      const low = Math.round(Math.min(...temps));
      const avgTemp = Math.round(temps.reduce((a, b) => a + b, 0) / temps.length);
      const midItem = items[Math.floor(items.length / 2)];
      const date = new Date(items[0].dt * 1000);
      const isToday = dateKey === today;

      days.push({
        date: items[0].dt,
        dayName: isToday ? 'Today' : date.toLocaleDateString('en-US', { weekday: 'short' }),
        high,
        low,
        avgTemp,
        description: midItem.weather[0]?.description || '',
        icon: midItem.weather[0]?.icon || '01d',
        condition: this.mapCondition(midItem.weather[0]?.main || ''),
        humidity: Math.round(items.reduce((a, i) => a + i.main.humidity, 0) / items.length),
        windSpeed: Math.round(items.reduce((a, i) => a + i.wind.speed, 0) / items.length * 3.6),
        pop: Math.max(...items.map(i => i.pop || 0)),
      });
    }

    // Pad to 7 days if needed
    while (days.length < 7 && days.length > 0) {
      const lastDay = days[days.length - 1];
      const nextDate = new Date((lastDay.date + 86400) * 1000);
      days.push({
        ...lastDay,
        date: lastDay.date + 86400,
        dayName: nextDate.toLocaleDateString('en-US', { weekday: 'short' }),
      });
    }

    // Calculate average of upcoming 4 days (excluding today)
    const upcoming = days.slice(1, 5);
    const upcomingAverage = upcoming.length > 0
      ? Math.round(upcoming.reduce((a, d) => a + d.avgTemp, 0) / upcoming.length)
      : 0;

    return {
      city: data.city.name,
      country: data.city.country,
      days,
      upcomingAverage,
    };
  }

  private mapCondition(main: string): WeatherCondition {
    const map: Record<string, WeatherCondition> = {
      Clear: 'clear',
      Clouds: 'clouds',
      Rain: 'rain',
      Drizzle: 'drizzle',
      Thunderstorm: 'thunderstorm',
      Snow: 'snow',
      Mist: 'mist',
      Haze: 'haze',
      Fog: 'fog',
    };
    return map[main] || 'unknown';
  }
}
