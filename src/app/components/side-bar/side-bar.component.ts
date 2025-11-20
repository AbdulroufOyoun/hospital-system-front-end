import { Component, HostListener, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DataService } from 'src/app/services/API/data.service';
import { LoginResponse } from 'src/app/Models/Register/Login/LoginResponse.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-side-bar',
  templateUrl: './side-bar.component.html',
  styleUrls: ['./side-bar.component.css'],
})
export class SideBarComponent implements OnInit, OnDestroy {
  isMobile: boolean = false;
  user: LoginResponse | null = null;
  role: string = '';
  private userSubscription?: Subscription;

  constructor(
    private modalService: NgbModal,
    private dataService: DataService,
    private router: Router
  ) {}

  ngOnInit() {
    this.checkWidth(window.innerWidth);
    this.userSubscription = this.dataService.user$.subscribe((user) => {
      this.user = user;
      if (user && user.role) {
        if (Array.isArray(user.role) && user.role.length > 0) {
          this.role = user.role[0];
        } else if (typeof user.role === 'string') {
          this.role = user.role;
        } else {
          this.role = '';
        }
      } else {
        this.role = '';
      }
    });
  }

  ngOnDestroy() {
    this.userSubscription?.unsubscribe();
  }

  logout() {
    this.dataService.logout().subscribe({
      next: () => {
        this.dataService.clearUser();
        this.router.navigate(['/login']);
      },
      error: () => {
        this.dataService.clearUser();
        this.router.navigate(['/login']);
      },
    });
  }

  open(content: unknown) {
    this.modalService.open(content);
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    const target = event.target as Window;
    this.checkWidth(target.innerWidth);
  }

  checkWidth(width: number) {
    if (width < 800) {
      this.isMobile = true;
    } else {
      this.isMobile = false;
    }
  }

  /**
   * التحقق من وجود role معين
   */
  hasRole(roleName: string): boolean {
    if (this.role === roleName) {
      return true;
    }
    if (this.user && this.user.role) {
      if (Array.isArray(this.user.role)) {
        return this.user.role.includes(roleName);
      }
      if (typeof this.user.role === 'string') {
        return this.user.role === roleName;
      }
    }
    return false;
  }
}
