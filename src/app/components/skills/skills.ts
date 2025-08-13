import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Skill {
  name: string;
  level: number;
}

interface Tech {
  name: string;
  icon: string;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.scss'
})
export class Skills implements OnInit, AfterViewInit {

  public techStack: Tech[] = [
    { name: 'Angular', icon: 'devicon-angularjs-plain colored' },
    { name: 'TypeScript', icon: 'devicon-typescript-plain colored' },
    { name: 'JavaScript', icon: 'devicon-javascript-plain colored' },
    { name: 'Node.js', icon: 'devicon-nodejs-plain colored' },
    { name: 'Tailwind CSS', icon: 'devicon-tailwindcss-plain colored' },
    { name: 'PostgreSQL', icon: 'devicon-postgresql-plain colored' },
    { name: 'GraphQL', icon: 'devicon-graphql-plain colored' },
    { name: 'Figma', icon: 'devicon-figma-plain colored' },
    { name: 'AWS', icon: 'devicon-amazonwebservices-plain colored' },
    { name: 'Docker', icon: 'devicon-docker-plain colored' },
    { name: 'Redis', icon: 'devicon-redis-plain colored' },
    { name: 'React', icon: 'devicon-react-original colored' }
  ];

  frontendSkills: Skill[] = [
    { name: 'Angular', level: 90 },
    { name: 'TypeScript', level: 85 },
    { name: 'JavaScript', level: 80 },
    { name: 'HTML5', level: 95 },
    { name: 'CSS3/SCSS', level: 88 },
    { name: 'Bootstrap', level: 75 }
  ];

  backendSkills: Skill[] = [
    { name: '.NET Core', level: 70 },
    { name: 'C#', level: 65 },
    { name: 'SQL Server', level: 60 },
    { name: 'Entity Framework', level: 55 },
    { name: 'Web API', level: 65 }
  ];

  toolsSkills: Skill[] = [
    { name: 'Git', level: 80 },
    { name: 'VS Code', level: 90 },
    { name: 'Postman', level: 75 },
    { name: 'Docker', level: 50 },
    { name: 'Azure DevOps', level: 60 }
  ];

  additionalSkills: string[] = [
    'Responsive Design',
    'RESTful APIs',
    'Agile/Scrum',
    'UI/UX Design',
    'Performance Optimization',
    'Testing',
    'CI/CD',
    'Microservices'
  ];

  ngOnInit() {
    // Initialize component
  }

  ngAfterViewInit() {
    this.animateSkillBars();
  }

  private animateSkillBars() {
    if (typeof window !== 'undefined') {
      setTimeout(() => {
        const skillBars = document.querySelectorAll('.skill-progress');
        skillBars.forEach((bar, index) => {
          setTimeout(() => {
            bar.classList.add('animate');
          }, index * 200);
        });
      }, 500);
    }
  }
}
