import { HttpRequest, HttpHandlerFn, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, throwError, finalize } from 'rxjs';
import { inject } from '@angular/core';
import { LoadingService } from './loading.service';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

export function JwtInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> {
  const loadingService = inject(LoadingService);
  const authService = inject(AuthService);
  const router = inject(Router);
  // Bỏ qua loading cho các API không cần thiết
  if (!req.url.includes('/api/ignore-loading')) {
    loadingService.show();
  }
  // Thêm JWT token nếu có
  const authToken = authService.getToken();
  let authReq = req;

  if (authToken) {
    authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${authToken}`
      }
    });
  }
  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      // Xử lý lỗi 401 Unauthorized
      if (error.status === 401) {
        authService.logout();
        router.navigate(['/auth/login']);
      }
      // Xử lý lỗi 403 Forbidden
      if (error.status === 403) {
        router.navigate(['/forbidden']);
      }
      // Chuyển tiếp lỗi để component có thể xử lý
      return throwError(() => error);
    }),
    finalize(() => {
      if (!req.url.includes('/api/ignore-loading')) {
        loadingService.hide();
      }
    })
  );
}