import { HttpInterceptorFn } from '@angular/common/http';
import { tap } from 'rxjs';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    tap({ next: () => console.log(req.method, req.url), error: (err) => console.log(err) }),
  );
};
