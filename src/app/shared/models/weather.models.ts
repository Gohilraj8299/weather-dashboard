export interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  description: string;
  icon: string;
  condition: WeatherCondition;
  pressure: number;
  visibility: number;
  sunrise: number;
  sunset: number;
  timezone: number;
  timestamp: number;
}

export interface ForecastDay {
  date: number;
  dayName: string;
  high: number;
  low: number;
  avgTemp: number;
  description: string;
  icon: string;
  condition: WeatherCondition;
  humidity: number;
  windSpeed: number;
  pop: number; // probability of precipitation
}

export interface ForecastData {
  city: string;
  country: string;
  days: ForecastDay[];
  upcomingAverage: number; // avg of next 4 days
}

export type WeatherCondition =
  | 'clear'
  | 'clouds'
  | 'rain'
  | 'drizzle'
  | 'thunderstorm'
  | 'snow'
  | 'mist'
  | 'haze'
  | 'fog'
  | 'unknown';

export interface WeatherState {
  currentWeather: WeatherData | null;
  forecast: ForecastData | null;
  loading: boolean;
  error: string | null;
  city: string;
}

export interface OpenWeatherCurrentResponse {
  name: string;
  sys: { country: string; sunrise: number; sunset: number };
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
  };
  wind: { speed: number; deg: number };
  weather: Array<{ description: string; icon: string; main: string; id: number }>;
  visibility: number;
  timezone: number;
  dt: number;
}

export interface OpenWeatherForecastItem {
  dt: number;
  main: { temp: number; feels_like: number; humidity: number };
  weather: Array<{ description: string; icon: string; main: string }>;
  wind: { speed: number };
  pop: number;
}

export interface OpenWeatherForecastResponse {
  city: { name: string; country: string };
  list: OpenWeatherForecastItem[];
}

export interface User {
  id: string;
  email: string;
  name: string;
  token: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}
