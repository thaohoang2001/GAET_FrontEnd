import { Component, Input, Output, EventEmitter, ViewChild } from '@angular/core';
import { Table, TableLazyLoadEvent } from 'primeng/table';
import { SHARED_MODULES } from '../../../shared/shared.module';

interface IConfig {
  toolbar?: {
    new?: boolean;
    delete?: boolean;
    export?: boolean;
    sync?: boolean;
  };
  actions?: {
    view?: boolean;
    edit?: boolean;
    sync?: boolean;
    delete?: boolean;
    export?: boolean;
  };
}

interface IPaginationConfig {
  enabled?: boolean;
  rows?: number;
  page?: number;
  rowsPerPageOptions?:number[]
}

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  standalone: true,
  imports: [SHARED_MODULES],
})
export class TableComponent {
  @Input() data: any[] = [];
  @Input() columns: any[] = [];
  @Input() selection: any[] = [];
  @Input() globalFilterFields: string[] = [];
  @Input() exportable = true;
  @Input() exportdata = true;
  @Input() title_list = '';
  @Input() first = 0;
  @Input() totalRecords: number = 0;
  @Input() config: IConfig = {
    toolbar: { new: true, delete: true, export: true, sync: true },
    actions: { view: true, edit: true, sync: true, delete: true, export: true },
  };
  @Input() paginationConfig: IPaginationConfig = {
    enabled: true, rows: 10,
      rowsPerPageOptions: []
   };

  @Output() onView = new EventEmitter<any>();
  @Output() onSync = new EventEmitter<any>();
  @Output() onEdit = new EventEmitter<any>();
  @Output() onDelete = new EventEmitter<any>();
  @Output() onDeleteSelected = new EventEmitter<void>();
  @Output() onExportCSV = new EventEmitter<void>();
  @Output() onLazyLoad = new EventEmitter<TableLazyLoadEvent>();

  @ViewChild('dt') dt!: Table;

  handleLazyLoad(event: TableLazyLoadEvent): void {
    const lazyEvent: TableLazyLoadEvent = {
      ...event,
      rows: event.rows ?? undefined,
      first: Math.floor((event.first ?? 0) / (event.rows ?? 1))
    };
    this.onLazyLoad.emit(lazyEvent);
  }

  exportCSV(): void {
    this.dt.exportCSV();
    this.onExportCSV.emit();
  }
}