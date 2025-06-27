import { Component, Input, Output, EventEmitter, ViewChild, ChangeDetectorRef, effect } from '@angular/core';
import { Table, TableLazyLoadEvent } from 'primeng/table';
import { SHARED_MODULES } from '../../../shared/shared.module';
import { LayoutService } from '../../../layout/service/layout.service';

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
  rowsPerPageOptions?: number[]
}

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss'],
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
  @Input() showSelectionColumn:boolean = false; // ✅ Mặc định hiện checkbox
  @Output() selectionChange = new EventEmitter<any[]>();

  @Input() paginationConfig: IPaginationConfig = {
    enabled: true, rows: 10,
    rowsPerPageOptions: []
  };

  @Input() tagConfig: Record<string, Record<string, 'success' | 'info' | 'warning' | 'danger'>> = {};

  @Output() onView = new EventEmitter<any>();
  @Output() onSync = new EventEmitter<any>();
  @Output() onEdit = new EventEmitter<any>();
  @Output() onDelete = new EventEmitter<any>();
  @Output() onDeleteSelected = new EventEmitter<void>();
  @Output() onExportCSV = new EventEmitter<void>();
  @Output() onLazyLoad = new EventEmitter<TableLazyLoadEvent>();
@Output() onSearch = new EventEmitter<Event>();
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
  onSelectionChange(event: any[]) {
  // this.selection = event;
  // this.selectionChange.emit(event);
  }
  handleSearch(keyword: Event) {
  this.onSearch.emit(keyword); 
}
  getSeverity(field: string, value: string): 'success' | 'info' | 'warning' | 'danger' {
    const cleanedValue = value
    return this.tagConfig?.[field]?.[cleanedValue] ?? 'info';
  }

  constructor(private cd: ChangeDetectorRef, public layout: LayoutService) { }
}