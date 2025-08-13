import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hover-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hover-card.html',
  styleUrl: './hover-card.scss'
})
export class HoverCard {
  @Input() placement: 'top' | 'bottom' | 'left' | 'right' = 'top';
  @Input() openDelay = 120;
  @Input() closeDelay = 120;

  isOpen = false;
  private openTimer: any;
  private closeTimer: any;

  onEnter(): void {
    if (this.closeTimer) clearTimeout(this.closeTimer);
    this.openTimer = setTimeout(() => { this.isOpen = true; }, this.openDelay);
  }

  onLeave(): void {
    if (this.openTimer) clearTimeout(this.openTimer);
    this.closeTimer = setTimeout(() => { this.isOpen = false; }, this.closeDelay);
  }
}


