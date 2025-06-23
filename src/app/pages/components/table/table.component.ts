import { Component, Input, Output, EventEmitter, ViewChild } from '@angular/core';
import { Table } from 'primeng/table';
import { SHARED_MODULES } from '../../../shared/shared.module';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  standalone: true,
  imports: [SHARED_MODULES]
})
export class TableComponent {
  @Input() data: any[] = [];
  @Input() columns: any[] = [];
  @Input() selection: any[] = [];
  @Input() globalFilterFields: string[] = [];
  @Input() exportable: boolean = true;
  @Input() exportdata: boolean = true;

  @Output() onView = new EventEmitter<any>();
  @Output() onSync = new EventEmitter<any>();
  @Output() onEdit = new EventEmitter<any>();
  @Output() onDelete = new EventEmitter<any>();
  @Output() onDeleteSelected = new EventEmitter<void>();
  @Output() onExportCSV = new EventEmitter<void>();
  @ViewChild('dt') dt!: Table;

  exportCSV() {
    this.dt.exportCSV();
    this.onExportCSV.emit(); // nếu muốn báo lên cha
  }
}
