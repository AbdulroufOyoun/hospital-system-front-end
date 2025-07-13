import { Component, ElementRef, HostListener, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DataService } from 'src/app/services/API/data.service';

@Component({
  selector: 'app-side-bar',
  templateUrl: './side-bar.component.html',
  styleUrls: ['./side-bar.component.css'],
})
export class SideBarComponent {
  isMobile: boolean = false;
  user: any;
  role!: string;
  constructor(
    private modalService: NgbModal,
    private dataService: DataService,
    private router: Router
  ) {
    this.user = this.dataService.user$;
    this.role = this.user.roles[0];
  }
  logout() {
    this.dataService.logout().subscribe((res: any) => {
      this.dataService.userToken$ = null;
      localStorage.removeItem('user');
      this.router.navigate(['/login']);
    });
  }
  open(content: any) {
    this.modalService.open(content);
  }
  ngOnInit() {
    this.checkWidth(window.innerWidth);
    console.log(this.role);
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
