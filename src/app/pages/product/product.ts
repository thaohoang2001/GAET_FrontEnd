import { Component, inject, OnInit } from '@angular/core';
import { ConfirmationService } from 'primeng/api';
import { DialogModule } from 'primeng/dialog';
import { SHARED_MODULES } from '../../shared/shared.module';
import { LoadingService } from '../../layout/service/loading.service';
import { Product, ProductService } from '../service/products.service';
import { ResponseHandlerService } from '../../layout/service/responseHandler.service';

@Component({
    standalone:true,
  selector: 'app-product-management',
  imports: [SHARED_MODULES],providers:[ProductService,ResponseHandlerService ],
  template: `
    <div class="product-management">
      <!-- Header -->
      <p-panel header="Quản lý sản phẩm" [toggleable]="false">
        
        <!-- Toolbar -->
        <p-toolbar styleClass="mb-4">
          <ng-template pTemplate="left">
            <p-button 
              label="Tải danh sách" 
              icon="pi pi-refresh" 
              class="mr-2"
              [loading]="loadingService.loading"
              (onClick)="loadProducts()">
            </p-button>
            <p-button 
              label="Tạo sản phẩm mẫu" 
              icon="pi pi-plus" 
              severity="success"
              [loading]="loadingService.loading"
              (onClick)="createSampleProduct()">
            </p-button>
          </ng-template>
          
          <ng-template pTemplate="right">
            <span class="p-input-icon-left">
              <i class="pi pi-search"></i>
              <input 
                type="text" 
                pInputText 
                [(ngModel)]="searchKeyword" 
                placeholder="Tìm kiếm sản phẩm..."
                (keyup.enter)="searchProducts()"
                class="mr-2"
              />
            </span>
            <p-button 
              icon="pi pi-search" 
              [loading]="loadingService.loading"
              (onClick)="searchProducts()">
            </p-button>
          </ng-template>
        </p-toolbar>

        <!-- Product Table -->
        <p-table 
          [value]="products" 
          [paginator]="true" 
          [rows]="10"
          [showCurrentPageReport]="true"
          currentPageReportTemplate="Hiển thị {first} đến {last} trong tổng số {totalRecords} sản phẩm"
          [rowsPerPageOptions]="[10, 25, 50]"
          [globalFilterFields]="['name', 'category', 'description']"
          responsiveLayout="scroll"
          styleClass="p-datatable-gridlines">
          
          <ng-template pTemplate="caption">
            <div class="flex justify-content-between align-items-center">
              <h5 class="m-0">Danh sách sản phẩm ({{products.length}})</h5>
            </div>
          </ng-template>
          
          <ng-template pTemplate="header">
            <tr>
              <th pSortableColumn="id">
                ID <p-sortIcon field="id"></p-sortIcon>
              </th>
              <th pSortableColumn="name">
                Tên sản phẩm <p-sortIcon field="name"></p-sortIcon>
              </th>
              <th pSortableColumn="price">
                Giá <p-sortIcon field="price"></p-sortIcon>
              </th>
              <th pSortableColumn="category">
                Danh mục <p-sortIcon field="category"></p-sortIcon>
              </th>
              <th>Mô tả</th>
              <th>Thao tác</th>
            </tr>
          </ng-template>
          
          <ng-template pTemplate="body" let-product>
            <tr>
              <td>{{product.id}}</td>
              <td>
                <span class="font-bold">{{product.name}}</span>
              </td>
              <td>
                <span class="font-semibold text-green-600">
                  {{product.price | currency:'VND':'symbol':'1.0-0'}}
                </span>
              </td>
              <td>
                <p-tag [value]="product.category" severity="info"></p-tag>
              </td>
              <td>
                <span class="text-sm">{{product.description | slice:0:50}}...</span>
              </td>
              <td>
                <div class="flex gap-2">
                  <p-button 
                    icon="pi pi-eye" 
                    severity="info"
                    size="small"
                    [text]="true"
                    pTooltip="Xem chi tiết"
                    (onClick)="viewProduct(product.id)">
                  </p-button>
                  <p-button 
                    icon="pi pi-pencil" 
                    severity="success"
                    size="small"
                    [text]="true"
                    pTooltip="Cập nhật"
                    (onClick)="updateProduct(product)">
                  </p-button>
                  <p-button 
                    icon="pi pi-trash" 
                    severity="danger"
                    size="small"
                    [text]="true"
                    pTooltip="Xóa"
                    (onClick)="confirmDelete(product.id)">
                  </p-button>
                </div>
              </td>
            </tr>
          </ng-template>
          
          <ng-template pTemplate="emptymessage">
            <tr>
              <td colspan="6" class="text-center">
                <div class="flex flex-column align-items-center justify-content-center py-5">
                  <i class="pi pi-inbox text-4xl text-400 mb-3"></i>
                  <span class="text-lg text-600">Không có sản phẩm nào</span>
                </div>
              </td>
            </tr>
          </ng-template>
        </p-table>

      </p-panel>

      <!-- Product Detail Dialog -->
      <p-dialog 
        header="Chi tiết sản phẩm" 
        [(visible)]="showDetailDialog" 
        [modal]="true"
        [style]="{width: '50vw'}"
        [breakpoints]="{'960px': '75vw', '640px': '90vw'}">
        
        <div *ngIf="selectedProduct" class="product-detail">
          <div class="grid">
            <div class="col-12 md:col-6">
              <div class="field">
                <label class="font-bold">ID:</label>
                <p>{{selectedProduct.id}}</p>
              </div>
              <div class="field">
                <label class="font-bold">Tên sản phẩm:</label>
                <p>{{selectedProduct.name}}</p>
              </div>
              <div class="field">
                <label class="font-bold">Giá:</label>
                <p class="text-green-600 font-semibold">
                  {{selectedProduct.price | currency:'VND':'symbol':'1.0-0'}}
                </p>
              </div>
            </div>
            <div class="col-12 md:col-6">
              <div class="field">
                <label class="font-bold">Danh mục:</label>
                <p><p-tag [value]="selectedProduct.category" severity="info"></p-tag></p>
              </div>
              <div class="field">
                <label class="font-bold">Mô tả:</label>
                <p>{{selectedProduct.description}}</p>
              </div>
            </div>
          </div>
        </div>
        
        <ng-template pTemplate="footer">
          <p-button 
            label="Đóng" 
            icon="pi pi-times" 
            [text]="true"
            (onClick)="showDetailDialog = false">
          </p-button>
          <p-button 
            label="Cập nhật" 
            icon="pi pi-pencil" 
            severity="success"
            (onClick)="updateProduct(selectedProduct!)">
          </p-button>
        </ng-template>
      </p-dialog>

      <!-- Toast for notifications -->
      <p-toast></p-toast>
      
      <!-- Confirmation Dialog -->
      <p-confirmDialog></p-confirmDialog>
    </div>
  `,
  styles: [`
    .product-management {
      padding: 1rem;
    }
    
    .product-detail .field {
      margin-bottom: 1rem;
    }
    
    .product-detail .field label {
      display: block;
      margin-bottom: 0.25rem;
      color: #6c757d;
    }
    
    .product-detail .field p {
      margin: 0;
      font-size: 1rem;
    }
    
    :host ::ng-deep .p-datatable .p-datatable-tbody > tr > td {
      padding: 0.75rem;
    }
    
    :host ::ng-deep .p-toolbar {
      border-radius: 6px;
    }
    
    :host ::ng-deep .p-panel .p-panel-content {
      padding: 1rem;
    }
  `]
})
export class ProductManagementComponent implements OnInit {
  private productService = inject(ProductService);
  private confirmationService = inject(ConfirmationService);
  public loadingService = inject(LoadingService);

  products: any[] = [];
  selectedProduct: any | null = null;
  searchKeyword = '';
  showDetailDialog = false;

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts().subscribe({
      next: (response: { data: Product[] }) => {
        this.products = response.data;
      },
      error: (error: unknown) => {
        console.error('Lỗi tải sản phẩm:', error);
      }
    });
  }

  viewProduct(id: number) {
    this.productService['getProductById'](id).subscribe({
      next: (response: { data: Product }) => {
        this.selectedProduct = response.data;
        this.showDetailDialog = true;
      },
      error: (error: unknown) => {
        console.error('Lỗi tải chi tiết:', error);
      }
    });
  }

  createSampleProduct() {
    const categories = ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports'];
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    
    const newProduct = {
      name: 'Sản phẩm mẫu ' + Date.now(),
      price: Math.floor(Math.random() * 1000000) + 50000,
      description: 'Đây là sản phẩm được tạo tự động với mô tả chi tiết và đầy đủ thông tin.',
      category: randomCategory
    };

    this.productService['createProduct'](newProduct).subscribe({
      next: (response: { data: Product }) => {
        this.products = [...this.products, response.data];
      },
      error: (error:unknown) => {
        console.error('Lỗi tạo sản phẩm:', error);
      }
    });
  }

  updateProduct(product: Product) {
    const updatedData = {
      name: product.name + ' (Đã cập nhật)',
      price: (product.price ?? 0) + Math.floor(Math.random() * 50000),
      description: product.description + ' - Cập nhật lúc ' + new Date().toLocaleString()
    };

    this.productService['updateProduct'](product.id, updatedData).subscribe({
      next: (response:{data:Product}) => {
        const index = this.products.findIndex(p => p.id === product.id);
        if (index !== -1) {
          this.products[index] = response.data;
          this.products = [...this.products]; // Trigger change detection
        }
        if (this.selectedProduct?.id === product.id) {
          this.selectedProduct = response.data;
        }
        this.showDetailDialog = false;
      },
      error: (error:unknown) => {
        console.error('Lỗi cập nhật:', error);
      }
    });
  }

  confirmDelete(id: number) {
    this.confirmationService.confirm({
      message: 'Bạn có chắc chắn muốn xóa sản phẩm này không?',
      header: 'Xác nhận xóa',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Có',
      rejectLabel: 'Không',
      accept: () => {
        this.deleteProduct(id);
      }
    });
  }

  deleteProduct(id: number) {
    this.productService['deleteProduct'](id).subscribe({
      next: () => {
        this.products = this.products.filter(p => Number(p.id) !== id);
        if (Number(this.selectedProduct?.id) === id) {
          this.selectedProduct = null;
          this.showDetailDialog = false;
        }
      },
      error: (error:unknown) => {
        console.error('Lỗi xóa sản phẩm:', error);
      }
    });
  }

  searchProducts() {
    if (!this.searchKeyword.trim()) {
      this.loadProducts();
      return;
    }

    this.productService['searchProducts'](this.searchKeyword).subscribe({
      next: (response: { data: Product[] }) => {
        this.products = response.data;
      },
      error: (error: unknown) => {
        console.error('Lỗi tìm kiếm:', error);
      }
    });
  }
}