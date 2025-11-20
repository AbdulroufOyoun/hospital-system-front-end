import { Component, OnInit, OnDestroy } from '@angular/core';
import {
  Notification,
  NotificationService,
  NotificationType,
} from 'src/app/services/notification/notification.service';
import { Subscription } from 'rxjs';

/**
 * مكون لعرض Toast Notifications
 */
@Component({
  selector: 'app-toast',
  templateUrl: './toast.component.html',
  styleUrls: ['./toast.component.css'],
})
export class ToastComponent implements OnInit, OnDestroy {
  notifications: Notification[] = [];
  private subscription?: Subscription;

  constructor(private notificationService: NotificationService) {}

  ngOnInit(): void {
    this.subscription = this.notificationService
      .getNotifications()
      .subscribe((notifications) => {
        this.notifications = notifications;
      });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  /**
   * إغلاق إشعار
   */
  dismiss(id: number): void {
    this.notificationService.remove(id);
  }

  /**
   * الحصول على class CSS حسب نوع الإشعار
   */
  getNotificationClass(type: NotificationType): string {
    const classes: Record<NotificationType, string> = {
      success: 'toast-success',
      error: 'toast-error',
      warning: 'toast-warning',
      info: 'toast-info',
    };
    return classes[type] || 'toast-info';
  }

  /**
   * الحصول على أيقونة حسب نوع الإشعار
   */
  getNotificationIcon(type: NotificationType): string {
    const icons: Record<NotificationType, string> = {
      success: 'fa-check-circle',
      error: 'fa-exclamation-circle',
      warning: 'fa-exclamation-triangle',
      info: 'fa-info-circle',
    };
    return icons[type] || 'fa-info-circle';
  }
}
