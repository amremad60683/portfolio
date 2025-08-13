import { Component, OnInit, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HoverCard } from '../ui/hover-card/hover-card';

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  category: 'frontend' | 'backend' | 'fullstack';
  liveUrl: string;
  githubUrl: string;
  websiteUrl?: string;
  features?: string[];
  icon?: string;
  visible: boolean;
  imageLoaded?: boolean;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, HoverCard],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class Projects implements OnInit, AfterViewInit, OnDestroy {
  categoryCounts: { all: number; frontend: number; backend: number; fullstack: number } = {
    all: 0,
    frontend: 0,
    backend: 0,
    fullstack: 0,
  };
  showFilters = true;
  readonly fallbackImage: string =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#6366f1"/>
            <stop offset="100%" stop-color="#8b5cf6"/>
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#g)"/>
        <g fill="white" fill-opacity="0.85">
          <circle cx="120" cy="120" r="6"/>
          <circle cx="260" cy="80" r="4"/>
          <circle cx="420" cy="160" r="5"/>
          <circle cx="680" cy="90" r="3"/>
          <circle cx="560" cy="220" r="6"/>
        </g>
        <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
              font-family="Segoe UI, Roboto, Arial" font-size="28" fill="white" opacity="0.9">
          Project Preview
        </text>
      </svg>
    `);

  projects: Project[] = [
    {
      id: 1,
      title: 'Trendify',
      description: 'Modern fashion e-commerce UI with clean layout and smooth interactions.',
      image: 'assets/trendify.jpg',
      technologies: ['Frontend', 'UI/UX', 'Responsive'],
      category: 'frontend',
      websiteUrl: 'https://trendify-ten.vercel.app/home',
      githubUrl: '',
      liveUrl: 'https://trendify-ten.vercel.app/home',
      icon: 'fa-globe',
      features: [
        'Product highlights and categories',
        'Responsive, mobile‑first layout',
        'Fast navigation and clean visuals'
      ],
      visible: false
    },
    {
      id: 2,
      title: 'Game Over',
      description: 'Login UI for Game Over with validation and clean classic styling.',
      image: 'assets/Game-Over.jpg',
      technologies: ['Frontend', 'Validation', 'Responsive'],
      category: 'frontend',
      websiteUrl: 'https://amremad60683.github.io/Game-Over/',
      githubUrl: '',
      liveUrl: 'https://amremad60683.github.io/Game-Over/',
      icon: 'fa-globe',
      features: [
        'Required field validation',
        'Classic form layout',
        'Deployed on GitHub Pages'
      ],
      visible: false
    },
    {
      id: 3,
      title: 'Mealify',
      description: 'Restaurant landing page with chefs, gallery, and contact sections.',
      image: 'assets/Mealify.jpg',
      technologies: ['Frontend', 'Responsive', 'Accessibility'],
      category: 'frontend',
      websiteUrl: 'https://amremad60683.github.io/Mealify/',
      githubUrl: '',
      liveUrl: 'https://amremad60683.github.io/Mealify/',
      icon: 'fa-globe',
      features: [
        'Hero with CTA (Book a table / Watch video)',
        'Chefs, Gallery, and Contact sections',
        'Deployed on GitHub Pages'
      ],
      visible: false
    },
    {
      id: 4,
      title: 'Weather',
      description: 'City weather search with current conditions and multi-day forecast.',
      image: 'assets/Weather.jpg',
      technologies: ['Frontend', 'API', 'Responsive'],
      category: 'frontend',
      websiteUrl: 'https://amremad60683.github.io/Weather/',
      githubUrl: '',
      liveUrl: 'https://amremad60683.github.io/Weather/',
      icon: 'fa-globe',
      features: [
        'Search city weather',
        'Current conditions and forecast',
        'Clean, responsive UI'
      ],
      visible: false
    }
  ];

  filteredProjects: Project[] = [];
  activeFilter: 'all' | 'frontend' | 'backend' | 'fullstack' = 'all';
  hasMoreProjects = false;
  private observer: IntersectionObserver | null = null;

  ngOnInit() {
    // Ensure imageLoaded defaults and initial filter
    this.projects = this.projects.map(p => ({ ...p, imageLoaded: false }));
    this.updateCategoryCounts();
    this.filterProjects('all');
  }

  ngAfterViewInit() {
    this.setupIntersectionObserver();
    this.animateProjects();
  }

  ngOnDestroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  setupIntersectionObserver() {
    if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
      this.observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const projectCard = entry.target as HTMLElement;
            const projectId = parseInt(projectCard.getAttribute('data-project-id') || '0');
            const project = this.projects.find(p => p.id === projectId);
            if (project) {
              project.visible = true;
            }
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      });

      // Observe all project cards (ids are already bound in the template)
      setTimeout(() => {
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach((card) => this.observer?.observe(card));
      }, 100);
    }
  }

  filterProjects(category: 'all' | 'frontend' | 'backend' | 'fullstack') {
    this.activeFilter = category;

    if (category === 'all') {
      this.filteredProjects = this.projects;
    } else {
      this.filteredProjects = this.projects.filter(project => project.category === category);
    }
    // Ensure cards appear immediately without requiring extra scroll
    this.filteredProjects.forEach((project, index) => {
      setTimeout(() => { project.visible = true; }, index * 80);
    });
  }

  animateProjects() {
    if (typeof window !== 'undefined') {
      this.filteredProjects.forEach((project, index) => {
        setTimeout(() => {
          project.visible = true;
        }, index * 150);
      });
    }
  }

  onImageLoad(project: Project) {
    project.imageLoaded = true;
  }

  onImageError(event: Event, project: Project) {
    const target = event.target as HTMLImageElement;
    if (target && target.src !== this.fallbackImage) {
      target.src = this.fallbackImage;
    }
    project.imageLoaded = true;
  }

  private updateCategoryCounts() {
    const frontend = this.projects.filter(p => p.category === 'frontend').length;
    const backend = this.projects.filter(p => p.category === 'backend').length;
    const fullstack = this.projects.filter(p => p.category === 'fullstack').length;
    this.categoryCounts = {
      all: this.projects.length,
      frontend,
      backend,
      fullstack,
    };

    // Hide filters if only one category has items (e.g., only frontend projects)
    const nonZeroCategories = [frontend, backend, fullstack].filter(c => c > 0).length;
    this.showFilters = nonZeroCategories > 1;
  }

  loadMoreProjects() {
    // Simulate loading more projects
    this.hasMoreProjects = false;
  }

  trackByProject(index: number, project: Project): number {
    return project.id;
  }

  openProject(project: Project) {
    const url = project.websiteUrl || project.liveUrl || project.githubUrl;
    if (url) {
      window.open(url, '_blank', 'noopener');
    }
  }
}
