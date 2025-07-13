import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Attachment } from 'src/app/Models/Attachments/Attachment';
import { DataService } from 'src/app/services/API/data.service';

@Component({
  selector: 'app-attachment',
  templateUrl: './attachment.component.html',
  styleUrls: ['./attachment.component.css'],
})
export class AttachmentComponent {
  reportId: number;
  attachments!: Attachment[];
  description!: string;
  image: any;
  formData: any;

  constructor(
    private dataService: DataService,
    private route: ActivatedRoute,
    private modalService: NgbModal
  ) {
    this.reportId = this.route.snapshot.params['id'];
  }

  ngOnInit(): void {
    this.getAttachments();
  }
  addPatientAttachment() {
    this.formData = new FormData();
    this.formData.append('file', this.image);
    this.formData.append('description', this.description);

    this.dataService
      .addPatientAttachment(this.formData, this.reportId)
      .subscribe(
        (res: any) => {
          this.getAttachments();
        },
        (error: any) => {}
      );
  }
  open(content: any) {
    this.modalService.open(content);
  }
  getAttachments() {
    this.dataService.showPatientAttachments(this.reportId).subscribe((res) => {
      this.attachments = res.data;
    });
  }
  uploadImage(event: any) {
    this.image = event.target.files[0];
  }
}
