import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbModalConfig, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { timeout } from 'rxjs';
import { Alert } from 'src/app/Models/alert';
import { pagination } from 'src/app/Models/paginate/pagination';
import { User } from 'src/app/Models/Users/users';
import { DataService } from 'src/app/services/API/data.service';
import { ExportService } from 'src/app/services/export/export.service';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css'],
})
export class TableComponent {
  paginate: pagination = { page: 1, pageSize: 5 };
  @Output() paginationDetails = new EventEmitter<pagination>();
  @Input() collectionSize!: number;
  @Input() records!: User[];
  pages!: number;
  selectedUser!: User;
  alerts!: Alert[];
  myForm!: FormGroup;

  constructor(
    config: NgbModalConfig,
    private modalService: NgbModal,
    private dataService: DataService,
    private fb: FormBuilder,
    private exportService: ExportService
  ) {
    config.backdrop = 'static';
    config.keyboard = false;
  }

  ngOnInit() {
    this.pages = (this.collectionSize * 10) / this.paginate.pageSize;

    this.myForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      password_confirmation: ['', Validators.required],
      name: ['', Validators.required],
      id_number: ['', Validators.required],
      role: ['0', Validators.required],
      specialization: ['', Validators.required],
    });
  }

  changePage() {
    setTimeout(() => {
      this.paginationDetails.emit(this.paginate);
      this.pages = (this.collectionSize * 10) / this.paginate.pageSize;
    }, 1);
  }

  addUser(form: FormGroup) {
    this.dataService.signUp(form.value).subscribe(
      (res: any) => {
        this.records.push(form.value);
        this.alerts = [
          {
            type: 'success',
            message: res.message,
          },
        ];
      },
      (error: any) => {
        this.alerts = [
          {
            type: 'danger',
            message: error.error.message,
          },
        ];
      }
    );
  }

  activeOrNot() {
    this.dataService.activeOrNot(this.selectedUser.id).subscribe(
      (res: any) => {
        const index = this.records.findIndex(
          (record) => record.id === this.selectedUser.id
        );
        if (index !== -1) {
          this.records[index].is_active = !this.selectedUser.is_active;
        }
        this.alerts = [
          {
            type: 'success',
            message: res.message,
          },
        ];
      },
      (error: any) => {
        this.alerts = [
          {
            type: 'danger',
            message: error.error.message,
          },
        ];
      }
    );
  }
  open(content: any, record: User) {
    this.modalService.open(content);
    this.selectedUser = record;
  }
  openAdd(content: any) {
    this.modalService.open(content);
  }

  close(alert: Alert) {
    this.alerts.splice(this.alerts.indexOf(alert), 1);
  }

  /**
   * تصدير البيانات إلى CSV
   */
  exportToCSV(): void {
    const headers = [
      'id',
      'name',
      'email',
      'specialization',
      'id_number',
      'role',
      'is_active',
    ];
    this.exportService.exportToCSV(this.records, 'users', headers);
  }

  /**
   * طباعة الجدول
   */
  printTable(): void {
    this.exportService.printTable('users-table');
  }
}
