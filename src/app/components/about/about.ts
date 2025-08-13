import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HoverCard } from '../ui/hover-card/hover-card';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, HoverCard],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class AboutComponent implements OnInit, AfterViewInit {
  ngOnInit() {
    // Simple initialization
  }

  ngAfterViewInit() {
    this.initAnimations();
  }

  private initAnimations() {
    // Check if we're in browser environment
    if (typeof window !== 'undefined' && typeof document !== 'undefined') {
      // Simple CSS-based animations will be handled by CSS
      // Add animation classes after a short delay
      setTimeout(() => {
        const aboutText = document.querySelector('.about-text');
        const aboutVisual = document.querySelector('.about-visual');
        const sectionHeader = document.querySelector('.section-header');
        const aboutCards = document.querySelectorAll('.about-card');
        const profileCard = document.querySelector('.profile-card');
        const floatingIcons = document.querySelectorAll('.floating-icon');

        if (sectionHeader) sectionHeader.classList.add('animate-in');
        if (aboutText) (aboutText as HTMLElement).classList.add('animate-in');
        if (aboutVisual) (aboutVisual as HTMLElement).classList.add('animate-in');
        aboutCards.forEach(card => card.classList.add('animate-in'));
        if (profileCard) profileCard.classList.add('animate-in');
        floatingIcons.forEach(icon => icon.classList.add('animate-in'));
      }, 100);
    }
  }
}
