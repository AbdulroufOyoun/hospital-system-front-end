import { Component, ElementRef, HostListener, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-side-bar',
  templateUrl: './side-bar.component.html',
  styleUrls: ['./side-bar.component.css'],
})
export class SideBarComponent {
  isMobile: boolean = false;
  constructor(private modalService: NgbModal) {}
  logout() {
    console.log('logout');
  }
  open(content: any) {
    this.modalService.open(content);
  }
  ngOnInit() {
    this.checkWidth(window.innerWidth);
  }
  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.checkWidth(event.target.innerWidth);
  }

  checkWidth(width: number) {
    if (width < 800) {
      // this.doSomething();
      this.isMobile = true;
      console.log('300');
    } else {
      this.isMobile = false;
    }
  }
}
