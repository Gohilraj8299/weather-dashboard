import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs/operators';
import { WeatherStateService } from '../../features/weather/services/weather-state.service';

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  const stateService = inject(WeatherStateService);

  stateService.setLoading(true);

  return next(req).pipe(
    finalize(() => stateService.setLoading(false))
  );
};
