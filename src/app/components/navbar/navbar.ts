import { Component, OnInit, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class NavbarComponent implements OnInit {
  isScrolled = signal(false);
  isMenuOpen = signal(false);
  isDarkTheme = signal(false);
  activeSection = signal('home');

  ngOnInit() {
    this.loadTheme();
    this.setupScrollSpy();
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (typeof window !== 'undefined') {
      this.isScrolled.set(window.scrollY > 50);
    }
  }

  toggleMenu() {
    this.isMenuOpen.update(value => !value);
  }

  toggleTheme() {
    this.isDarkTheme.update(value => !value);
    this.applyTheme();
  }

  private loadTheme() {
    // Check if we're in browser environment
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme) {
        this.isDarkTheme.set(savedTheme === 'dark');
        this.applyTheme();
      } else {
        // Check system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        this.isDarkTheme.set(prefersDark);
        this.applyTheme();
      }
    }
  }

  private applyTheme() {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      const theme = this.isDarkTheme() ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('theme', theme);
    }
  }

  private setupScrollSpy() {
    if (typeof window !== 'undefined') {
      const sections = ['home', 'about', 'skills', 'projects', 'education', 'contact'];

      window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
          const element = document.getElementById(section);
          if (element) {
            const rect = element.getBoundingClientRect();
            if (rect.top <= 100 && rect.bottom >= 100) {
              current = section;
            }
          }
        });

        if (current && this.activeSection() !== current) {
          this.activeSection.set(current);
        }
      });
    }
  }

  scrollToSection(sectionId: string) {
    if (typeof document !== 'undefined') {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        this.isMenuOpen.set(false);
      }
    }
  }
}
