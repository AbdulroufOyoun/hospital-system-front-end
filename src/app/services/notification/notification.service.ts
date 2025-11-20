import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

/**
 * أنواع الإشعارات
 */
export type NotificationType = 'success' | 'error' | 'warning' | 'info';

/**
 * واجهة للإشعار
 */
export interface Notification {
  id: number;
  type: NotificationType;
  message: string;
  title?: string;
  duration?: number;
  dismissible?: boolean;
}

/**
 * خدمة لإدارة الإشعارات (Toast Notifications)
 */
@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private notifications$ = new BehaviorSubject<Notification[]>([]);
  private notificationId = 0;

  /**
   * الحصول على قائمة الإشعارات
   */
  getNotifications(): Observable<Notification[]> {
    return this.notifications$.asObservable();
  }

  /**
   * إضافة إشعار جديد
   * @param type نوع الإشعار
   * @param message رسالة الإشعار
   * @param title عنوان الإشعار (اختياري)
   * @param duration مدة عرض الإشعار بالمللي ثانية (افتراضي: 5000)
   * @param dismissible قابل للإغلاق (افتراضي: true)
   */
  show(
    type: NotificationType,
    message: string,
    title?: string,
    duration: number = 5000,
    dismissible: boolean = true
  ): void {
    const notification: Notification = {
      id: ++this.notificationId,
      type,
      message,
      title,
      duration,
      dismissible,
    };

    const currentNotifications = this.notifications$.value;
    this.notifications$.next([...currentNotifications, notification]);

    // إزالة الإشعار تلقائياً بعد المدة المحددة
    if (duration > 0) {
      setTimeout(() => {
        this.remove(notification.id);
      }, duration);
    }
  }

  /**
   * إضافة إشعار نجاح
   */
  success(message: string, title?: string, duration?: number): void {
    this.show('success', message, title, duration);
  }

  /**
   * إضافة إشعار خطأ
   */
  error(message: string, title?: string, duration?: number): void {
    this.show('error', message, title, duration || 7000);
  }

  /**
   * إضافة إشعار تحذير
   */
  warning(message: string, title?: string, duration?: number): void {
    this.show('warning', message, title, duration);
  }

  /**
   * إضافة إشعار معلومات
   */
  info(message: string, title?: string, duration?: number): void {
    this.show('info', message, title, duration);
  }

  /**
   * إزالة إشعار
   */
  remove(id: number): void {
    const currentNotifications = this.notifications$.value;
    this.notifications$.next(
      currentNotifications.filter((notification) => notification.id !== id)
    );
  }

  /**
   * إزالة جميع الإشعارات
   */
  clear(): void {
    this.notifications$.next([]);
  }
}
