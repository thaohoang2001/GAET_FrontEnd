// 3. Product Model
export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
}

// 4. Product Service sử dụng ResponseHandlerService
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseResponse, PaginationResponse } from '../../utils/res/app.response';
import { ResponseHandlerService } from '../../layout/service/responseHandler.service';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private http = inject(HttpClient);
  private responseHandler = inject(ResponseHandlerService);
  private apiUrl = 'https://tpp-portal-api-dev.savyint.com/api/v1/products';

  // Lấy danh sách sản phẩm

  // Observable<BaseResponse<PaginationResponse<CountryModel>>>
  getProducts(): Observable<BaseResponse<PaginationResponse<Product[]>>> {
    return this.responseHandler.handleApiCall(
      this.http.get<any>(this.apiUrl),
      {
        successMessage: "Tải danh sách sản phẩm thành công!",
        errorMessage: "Không thể tải danh sách sản phẩm"
      }
    );
  }
   
  // Lấy chi tiết sản phẩm với retry logic mạnh
  getProductById(id: number): Observable<BaseResponse<Product>> {
    return this.responseHandler.handleApiCall(
      this.http.get<BaseResponse<Product>>(`${this.apiUrl}/${id}`),
      {
        successMessage: "Tải thông tin sản phẩm thành công!",
        errorMessage: "Không thể tải thông tin sản phẩm",
        retry: {
          count: 5,
          delay: 1500,
          maxRetries: 5,
          retryCondition: (error) => {
            // Retry cho network errors và server errors
            return error instanceof HttpErrorResponse && 
                   (error.status === 0 || error.status >= 500);
          }
        },
        timeout: {
          time: 20000,
          errorMessage: "Yêu cầu quá thời gian chờ"
        }
      }
    );
  }

  // Tạo sản phẩm mới
  createProduct(product: Omit<Product, 'id'>): Observable<BaseResponse<Product>> {
    return this.responseHandler.handleApiCall(
      this.http.post<BaseResponse<Product>>(this.apiUrl, product),
      {
        successMessage: "Tạo sản phẩm mới thành công!",
        errorMessage: "Không thể tạo sản phẩm mới",
        onSuccess: (data) => {
          console.log('Sản phẩm mới được tạo:', data);
          // Có thể thêm logic khác như refresh cache, navigate, etc.
        },
        onError: (error) => {
          console.error('Lỗi tạo sản phẩm:', error);
          // Custom error handling
        }
      }
    );
  }

  // Cập nhật sản phẩm
  updateProduct(id: number, product: Partial<Product>): Observable<BaseResponse<Product>> {
    return this.responseHandler.handleApiCall(
      this.http.put<BaseResponse<Product>>(`${this.apiUrl}/${id}`, product),
      {
        successMessage: "Cập nhật sản phẩm thành công!",
        errorMessage: "Không thể cập nhật sản phẩm",
        retry: {
          count: 3,
          delay: 2000,
          maxRetries: 3,
          retryCondition: (error) => {
            return error instanceof HttpErrorResponse && error.status >= 500;
          }
        }
      }
    );
  }

  // Xóa sản phẩm (không hiện success message)
  deleteProduct(id: number): Observable<BaseResponse<void>> {
    return this.responseHandler.handleApiCall(
      this.http.delete<BaseResponse<void>>(`${this.apiUrl}/${id}`),
      {
        showSuccessMessage: false, // Không hiện thông báo success
        errorMessage: "Không thể xóa sản phẩm",
        onSuccess: () => {
          console.log(`Sản phẩm ${id} đã được xóa`);
        }
      }
    );
  }

  // Tìm kiếm sản phẩm với timeout ngắn
  searchProducts(keyword: string): Observable<BaseResponse<Product[]>> {
    return this.responseHandler.handleApiCall(
      this.http.get<BaseResponse<Product[]>>(`${this.apiUrl}/search?q=${keyword}`),
      {
        successMessage: "Tìm kiếm hoàn tất!",
        errorMessage: "Lỗi khi tìm kiếm sản phẩm",
        timeout: {
          time: 5000, // 5 giây
          errorMessage: "Tìm kiếm quá thời gian chờ"
        },
        showSuccessMessage: false // Không cần hiện success cho search
      }
    );
  }
}