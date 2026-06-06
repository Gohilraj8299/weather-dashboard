# WeatherDash — Angular Weather Dashboard

A production-grade Angular weather dashboard for the Simbiotik Solutions placement practical assessment.

## ✅ Features Implemented

- **Current Weather**: Real-time temperature, humidity, wind, visibility, pressure, sunrise/sunset
- **7-Day Forecast** with high/low temps and weather icons
- **4-Day Average** calculation displayed prominently
- **Location Detection**: Auto-detects user GPS, falls back to Bengaluru
- **City Search**: Debounced RxJS stream (500ms) with `debounceTime`, `distinctUntilChanged`, `filter`
- **Auth Guard**: Route protection with login/logout flow
- **Progress Bar**: Blue animated bar during API requests (interceptor-based)
- **Error State**: Yellow retry UI on request failures
- **Skeleton Loaders**: Shimmer placeholders while data loads
- **Responsive Design**: Tailwind CSS, mobile-first layout
- **Unit Tests**: WeatherStateService, AuthService, DashboardComponent

---

## 🚀 Quick Start

### 1. Prerequisites
- Node.js 18+ and npm
- Angular CLI: `npm install -g @angular/cli`

### 2. Clone & Install
```bash
git clone https://github.com/YOUR_USERNAME/weather-dashboard.git
cd weather-dashboard
npm install
```

### 3. Get Your OpenWeatherMap API Key
1. Go to [https://openweathermap.org/api](https://openweathermap.org/api)
2. Sign up for a FREE account
3. Go to **API keys** tab and copy your key

### 4. Set Your API Key
Open `src/environments/environment.ts` and replace:
```ts
openWeatherApiKey: 'YOUR_API_KEY_HERE',
```
Do the same in `src/environments/environment.prod.ts`.

### 5. Run the App
```bash
npm start
```
Open `http://localhost:4200`

**Demo Login:**
- Email: `demo@weather.com`
- Password: `demo123`

---

## 🧪 Running Tests
```bash
npm test
```

---

## 🚢 Deploy to GitHub Pages

### 1. Create a GitHub repo named `weather-dashboard`

### 2. Initialize git and push
```bash
git init
git add .
git commit -m "feat: initial weather dashboard implementation"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/weather-dashboard.git
git push -u origin main
```

### 3. Create branches per assignment requirements
```bash
git checkout -b feature/weather-api
git checkout -b feature/auth-guard
git checkout -b feature/forecast-display
git checkout main
```

### 4. Deploy to GitHub Pages
```bash
npm run deploy
```
Your app will be live at: `https://YOUR_USERNAME.github.io/weather-dashboard/`

---

## 📂 Project Structure

```
src/app/
├── core/
│   ├── guards/         # authGuard (route protection)
│   ├── interceptors/   # loadingInterceptor (progress bar)
│   └── services/       # AuthService
├── features/
│   ├── auth/login/     # LoginComponent
│   └── weather/
│       ├── components/
│       │   ├── current-weather/   # Main weather card
│       │   ├── forecast-card/     # 7-day + 4-day table
│       │   ├── search-bar/        # RxJS debounced search
│       │   └── skeleton-loader/   # Loading placeholders
│       ├── services/
│       │   ├── weather-api.service.ts    # HTTP calls
│       │   ├── weather-state.service.ts  # Signal-based state
│       │   └── weather-facade.service.ts # Orchestration
│       └── weather-dashboard.component.ts
└── shared/
    ├── components/
    │   ├── progress-bar/   # Blue loading bar
    │   └── error-retry/    # Yellow error UI
    └── models/             # TypeScript interfaces
```

---

## 🔧 Tech Stack

| Tech | Usage |
|------|-------|
| Angular 19 | Framework (standalone components) |
| RxJS 7 | `debounceTime`, `distinctUntilChanged`, `forkJoin`, `switchMap` |
| Angular Signals | Reactive state management |
| Tailwind CSS 3 | All styling — responsive, utility-first |
| OpenWeatherMap API | Weather + Forecast data |
| GitHub Pages | Live deployment |

---

## 📝 Git Commit Convention

```
feat: add weather forecast component
fix: handle 404 city not found error
chore: configure tailwind and global styles
test: add unit tests for WeatherStateService
docs: update README with deployment steps
```
