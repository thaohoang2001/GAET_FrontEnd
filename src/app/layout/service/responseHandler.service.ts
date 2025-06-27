import { HttpErrorResponse, HttpStatusCode } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { MessageService } from 'primeng/api';
import { Observable, throwError, timer } from 'rxjs';
import {
    catchError,
    concatMap,
    finalize,
    retryWhen,
    tap,
    timeout,
} from 'rxjs/operators';
import { LoadingService } from './loading.service';
import { ApiOptions, BaseResponse } from '../../utils/res/app.response';

@Injectable({
  providedIn: 'root',
})
export class ResponseHandlerService {
  // private messageService = inject(MessageService);

  private loadingService = inject(LoadingService);
  public handleApiCall<T>(
    observable: Observable<BaseResponse<T>>,
    options: ApiOptions<T> = {}
  ): Observable<BaseResponse<T>> {
    // Default options
    const defaultOptions: ApiOptions<T> = {
      successMessage: "Operation completed successfully",
      errorMessage: "Operation failed",
      showSuccessMessage: true,
      showErrorMessage: true,
      showSpinner: true,
      spinnerId: 'global',
      retry: {
        count: 3, 
        delay: 1000,
        maxRetries: 3,
        retryCondition: (error: unknown) => {
          // Retry only for server errors
          return error instanceof HttpErrorResponse &&
            error.status >= 500 &&
            error.status < 600;
        }
      },
      timeout: {
        time: 30000,
        errorMessage: 'Request timeout'
      },
      onError: (error: unknown) => {
        if (error instanceof HttpErrorResponse) {
          if (error.status === 403) {
              // this.showMessage.showToast.success('Thành công', 'Lấy danh sách sản phẩm');
            // this.messageService.add({
            //   severity: 'error',
            //   summary: "Permission Denied",
            //   detail: "You don't have permission to perform this action"
            // });
          } else if (error.status === 409) {
            // this.messageService.add({
            //   severity: 'warn',
            //   summary: "Duplicate Entry",
            //   detail: "This item already exists"
            // });
          } else if (error.status === 400) {
            // this.messageService.add({
            //   severity: 'error',
            //   summary: "Error",
            //   detail: error.error?.message || "Bad request"
            // });
          } else {
            // this.messageService.add({
            //   severity: 'error',
            //   summary: "Error",
            //   detail: "An unexpected error occurred: " + (error.error?.message || error.message)
            // });
          }
        } else if (error instanceof Error) {
          // this.messageService.add({
          //   severity: 'error',
          //   summary: "Error",
          //   detail: error.message
          // });
        }
      }
    };

    // Merge options
    const mergedOptions = { ...defaultOptions, ...options };
    const {
      successMessage,
      errorMessage,
      showSuccessMessage,
      showErrorMessage,
      showSpinner,
      spinnerId,
      retry,
      timeout: timeoutConfig
    } = mergedOptions;

    // Show spinner if needed
    if (showSpinner) {
      this.loadingService.show();
    }

    return observable.pipe(
      // Add timeout
      timeout({
        each: timeoutConfig?.time ?? 10000,
        with: () => throwError(() => new Error(timeoutConfig?.errorMessage ?? 'Request timeout'))
      }),

      // Handle success response
      tap((response: BaseResponse<T>) => {
        if (response.status) {
          if (showSuccessMessage) {
            // this.messageService.add({
            //   severity: 'success',
            //   summary: "Success",
            //   detail: successMessage ?? "Operation completed successfully"
            // });
          }
          if (mergedOptions.onSuccess) {
            mergedOptions.onSuccess(response.data);
          }
        } else {
          throw new Error(response.message || errorMessage);
        }
      }),

      // Handle retry logic
      retryWhen(errors =>
        errors.pipe(
          concatMap((error, index) => {
            const retryAttempt = index + 1;

            // Check if we should retry
            let shouldRetry = false;

            if (retry) {
              if (retry.retryCondition) {
                shouldRetry = retry.retryCondition(error) &&
                  retryAttempt < (retry.maxRetries ?? 3);
              }
            }

            if (shouldRetry) {
              // Show retry notification
              // this.messageService.add({
              //   severity: 'info',
              //   summary: "Retrying",
              //   detail: `Attempt ${retryAttempt} of ${retry?.maxRetries ?? 3}`
              // });

              // Delay between retries
              return timer((retry?.delay ?? 2000) * retryAttempt);
            }

            // If we shouldn't retry, throw the error
            return throwError(() => error);
          })
        )
      ),

      // Handle errors
      catchError((error: unknown) => {
        if (!mergedOptions.onError && showErrorMessage) {
          let errorMsg = errorMessage;

          if (error instanceof HttpErrorResponse) {
            errorMsg = error.error?.message || errorMessage;
          } else if (error instanceof Error) {
            if (error.name === 'TimeoutError') {
              errorMsg = timeoutConfig?.errorMessage ?? 'Request timeout';
            } else {
              errorMsg = error.message;
            }
          }

          // this.messageService.add({
          //   severity: 'error',
          //   summary: "Error",
          //   detail: errorMsg
          // });
        }

        if (mergedOptions.onError) {
          mergedOptions.onError(error);
        }

        return throwError(() => error);
      }),

      // Cleanup
      finalize(() => {
        if (showSpinner) {
          this.loadingService.hide();
        }
      })
    );
  }
}