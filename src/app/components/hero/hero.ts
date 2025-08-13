import { Component, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class HeroComponent implements AfterViewInit {
  ngAfterViewInit() {
    this.initAnimations();
    this.initParticles();
    this.initTypingEffect();
  }

  initAnimations() {
    if (typeof window !== 'undefined') {
      const heroContent = document.querySelector('.hero-content');
      const heroSubtitle = document.querySelector('.hero-subtitle');
      const heroDescription = document.querySelector('.hero-description');
      const heroButtons = document.querySelector('.hero-buttons');
      const heroStats = document.querySelector('.hero-stats');

      if (heroContent) {
        setTimeout(() => {
          heroContent.classList.add('animate-in');
        }, 100);
      }

      if (heroSubtitle) {
        setTimeout(() => {
          heroSubtitle.classList.add('animate-in');
        }, 400);
      }

      if (heroDescription) {
        setTimeout(() => {
          heroDescription.classList.add('animate-in');
        }, 700);
      }

      if (heroButtons) {
        setTimeout(() => {
          heroButtons.classList.add('animate-in');
        }, 1000);
      }

      if (heroStats) {
        setTimeout(() => {
          heroStats.classList.add('animate-in');
        }, 1300);
      }
    }
  }

  initParticles() {
    if (typeof window !== 'undefined' && (window as any).particlesJS) {
      (window as any).particlesJS('particles-js', {
        particles: {
          number: {
            value: 80,
            density: {
              enable: true,
              value_area: 800
            }
          },
          color: {
            value: '#6366f1'
          },
          shape: {
            type: 'circle',
            stroke: {
              width: 0,
              color: '#000000'
            }
          },
          opacity: {
            value: 0.5,
            random: false,
            anim: {
              enable: false,
              speed: 1,
              opacity_min: 0.1,
              sync: false
            }
          },
          size: {
            value: 3,
            random: true,
            anim: {
              enable: false,
              speed: 40,
              size_min: 0.1,
              sync: false
            }
          },
          line_linked: {
            enable: true,
            distance: 150,
            color: '#6366f1',
            opacity: 0.4,
            width: 1
          },
          move: {
            enable: true,
            speed: 6,
            direction: 'none',
            random: false,
            straight: false,
            out_mode: 'out',
            bounce: false,
            attract: {
              enable: false,
              rotateX: 600,
              rotateY: 1200
            }
          }
        },
        interactivity: {
          detect_on: 'canvas',
          events: {
            onhover: {
              enable: true,
              mode: 'repulse'
            },
            onclick: {
              enable: true,
              mode: 'push'
            },
            resize: true
          },
          modes: {
            grab: {
              distance: 400,
              line_linked: {
                opacity: 1
              }
            },
            bubble: {
              distance: 400,
              size: 40,
              duration: 2,
              opacity: 8,
              speed: 3
            },
            repulse: {
              distance: 200,
              duration: 0.4
            },
            push: {
              particles_nb: 4
            },
            remove: {
              particles_nb: 2
            }
          }
        },
        retina_detect: true
      });
    }
  }

  initTypingEffect() {
    if (typeof window !== 'undefined') {
      const titleElement = document.querySelector('.title');
      if (titleElement) {
        const text = titleElement.textContent || '';
        titleElement.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
          if (i < text.length) {
            titleElement.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
          }
        };
        setTimeout(typeWriter, 1000);
      }
    }
  }

  scrollToNext() {
    if (typeof document !== 'undefined') {
      const next = document.querySelector('#about');
      if (next) {
        (next as HTMLElement).scrollIntoView({ behavior: 'smooth' });
      }
    }
  }
}
