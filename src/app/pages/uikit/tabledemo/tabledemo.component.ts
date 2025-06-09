import { LoadingService } from './../../../layout/service/loading.service';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ConfirmationService, LazyLoadEvent, MessageService } from 'primeng/api';
import { Table, TableLazyLoadEvent } from 'primeng/table';
import { SHARED_MODULES } from '../../../shared/shared.module';
import { TableComponent } from '../../components/table/table.component';
import { Customer, CustomerService, Representative } from '../../service/customer.service';

interface expandedRows {
    [key: string]: boolean;
}

@Component({
    selector: 'app-table-demo',
    standalone: true,
    imports: [SHARED_MODULES, TableComponent],
    templateUrl: './tabledemo.component.html',
    styleUrls: ['./tabledemo.component.scss'],
    providers: [ConfirmationService, MessageService, CustomerService]
})
export class TableDemo implements OnInit {
    customers1: Customer[] = [];
    customers2: Customer[] = [];
    customers3: Customer[] = [];
    selectedCustomers1: Customer[] = [];
    selectedCustomer: Customer = {};
    representatives: Representative[] = [];
    statuses: any[] = [];
    rowGroupMetadata: any;
    expandedRows: expandedRows = {};
    activityValues: number[] = [0, 100];
    isExpanded: boolean = false;
    balanceFrozen: boolean = false;
    first: number = 0
    columns = [
        { field: 'name', header: 'Name', width: '20%', sort: true },
        { field: 'email', header: 'Email', width: '30%' },
        { field: 'role', header: 'Role', sort: true },
    ];
    @ViewChild('filter') filter!: ElementRef;
    @ViewChild(TableComponent) tableComponent!: TableComponent;

    constructor(private customerService: CustomerService,
        private loadingService: LoadingService
    ) { }

    ngOnInit() {
        this.loadingService.show()
        setTimeout(() => {
            this.loadingService.hide()
        }, 500);
    }
    handleLazyLoad(event: TableLazyLoadEvent) {
        console.log("event", event)
    }
    editCustomer(customer?: Customer | null) {
        this.loadingService.show()
        // console.log("customer", customer)
        // if (customer) {
        //     this.selectedCustomer = { ...customer };
        //     console.log('Edit:', this.selectedCustomer);
        // } else {
        //     this.selectedCustomer = {};
        //     console.log('Create new customer');
        // }
    }

    deleteCustomer(customer: Customer) {
        this.customers1 = this.customers1.filter(c => c.id !== customer.id);
        this.selectedCustomer = {};
        console.log('Deleted customer:', customer);
    }

    deleteSelectedCustomers() {
        this.customers1 = this.customers1.filter(c => !this.selectedCustomers1.includes(c));
        this.selectedCustomers1 = [];
        console.log('Deleted selected customers');
    }

    exportCSV() {
        this.tableComponent?.exportCSV();
    }

    onSort() {
        this.updateRowGroupMetaData();
    }

    updateRowGroupMetaData() {
        this.rowGroupMetadata = {};

        if (this.customers3) {
            for (let i = 0; i < this.customers3.length; i++) {
                const rowData = this.customers3[i];
                const representativeName = rowData?.representative?.name || '';

                if (i === 0) {
                    this.rowGroupMetadata[representativeName] = { index: 0, size: 1 };
                } else {
                    const previousRowData = this.customers3[i - 1];
                    const previousRowGroup = previousRowData?.representative?.name;
                    if (representativeName === previousRowGroup) {
                        this.rowGroupMetadata[representativeName].size++;
                    } else {
                        this.rowGroupMetadata[representativeName] = { index: i, size: 1 };
                    }
                }
            }
        }
    }

    expandAll() {
        this.isExpanded = !this.isExpanded;
    }

    formatCurrency(value: number) {
        return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
    }

    onGlobalFilter(table: Table, event: Event) {
        table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
    }

    clear(table: Table) {
        table.clear();
        this.filter.nativeElement.value = '';
    }

    getSeverity(status: string) {
        switch (status) {
            case 'qualified':
            case 'instock':
            case 'INSTOCK':
            case 'DELIVERED':
            case 'delivered':
                return 'success';

            case 'negotiation':
            case 'lowstock':
            case 'LOWSTOCK':
            case 'PENDING':
            case 'pending':
                return 'warn';

            case 'unqualified':
            case 'outofstock':
            case 'OUTOFSTOCK':
            case 'CANCELLED':
            case 'cancelled':
                return 'danger';

            default:
                return 'info';
        }
    }

    calculateCustomerTotal(name: string) {
        let total = 0;

        if (this.customers2) {
            for (let customer of this.customers2) {
                if (customer.representative?.name === name) {
                    total++;
                }
            }
        }

        return total;
    }
}
