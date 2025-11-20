import { Component, Input } from '@angular/core';

/**
 * مكون لعرض حالة فارغة (Empty State)
 */
@Component({
  selector: 'app-empty-state',
  templateUrl: './empty-state.component.html',
  styleUrls: ['./empty-state.component.css'],
})
export class EmptyStateComponent {
  @Input() icon: string = 'fa-inbox';
  @Input() title: string = 'No data available';
  @Input() message: string = 'There are no items to display.';
  @Input() actionText?: string;
  @Input() showAction: boolean = false;
}
