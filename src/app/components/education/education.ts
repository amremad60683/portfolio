import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface EducationItem {
  id: number;
  degree: string;
  institution: string;
  period: string;
  description: string;
  achievements?: string[];
  gpa?: string;
}

interface Certificate {
  id: number;
  title: string;
  issuer: string;
  date: string;
}

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './education.html',
  styleUrl: './education.scss'
})
export class Education implements OnInit, AfterViewInit {
  educationHistory: EducationItem[] = [
    {
      id: 1,
      degree: 'Bachelor of Computer Science',
      institution: 'University of Technology',
      period: '2019 - 2023',
      description: 'Specialized in Software Engineering with focus on web development and database management.',
      achievements: [
        'Graduated with First Class Honours',
        'Final Year Project: E-commerce Platform using Angular and .NET Core',
        'Member of Computer Science Society',
        'Completed 3 internships during studies'
      ],
      gpa: '3.8/4.0'
    },
    {
      id: 2,
      degree: 'High School Diploma',
      institution: 'Science and Technology High School',
      period: '2016 - 2019',
      description: 'Specialized in Mathematics and Physics with strong foundation in analytical thinking.',
      achievements: [
        'Graduated with Distinction',
        'Mathematics Olympiad Participant',
        'Science Club President',
        'Volunteer at local community center'
      ]
    }
  ];

  certificates: Certificate[] = [
    {
      id: 1,
      title: 'Microsoft Certified: Azure Developer Associate',
      issuer: 'Microsoft',
      date: 'December 2023'
    },
    {
      id: 2,
      title: 'Angular Development',
      issuer: 'Udemy',
      date: 'November 2023'
    },
    {
      id: 3,
      title: 'Web Development Bootcamp',
      issuer: 'Coursera',
      date: 'October 2023'
    },
    {
      id: 4,
      title: 'Git & GitHub Masterclass',
      issuer: 'LinkedIn Learning',
      date: 'September 2023'
    }
  ];

  ngOnInit() {
    // Component initialization
  }

  ngAfterViewInit() {
    this.animateEducationItems();
  }

  private animateEducationItems() {
    if (typeof window !== 'undefined') {
      // Animate timeline items
      setTimeout(() => {
        const timelineItems = document.querySelectorAll('.timeline-item');
        timelineItems.forEach((item, index) => {
          setTimeout(() => {
            item.classList.add('animate-in');
          }, index * 300);
        });
      }, 500);

      // Animate certificate cards
      setTimeout(() => {
        const certificateCards = document.querySelectorAll('.certificate-card');
        certificateCards.forEach((card, index) => {
          setTimeout(() => {
            card.classList.add('animate-in');
          }, index * 200);
        });
      }, 1000);
    }
  }

  trackByEducation(index: number, education: EducationItem): number {
    return education.id;
  }

  trackByCertificate(index: number, certificate: Certificate): number {
    return certificate.id;
  }
}
