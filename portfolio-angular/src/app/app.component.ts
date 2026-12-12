import { Component } from '@angular/core';
import { techIcons } from './tech-icons';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.component.html'
})
export class AppComponent {
  menuOpen = false;
  readonly icons = techIcons;

  readonly skills = [
    { group: 'Backend', items: ['Java 17 / 21', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'Microservices', 'REST APIs'] },
    { group: 'Frontend', items: ['Angular', 'TypeScript', 'RxJS', 'NgRx', 'JavaScript', 'SCSS'] },
    { group: 'Data & Messaging', items: ['Oracle', 'PostgreSQL', 'MongoDB', 'Kafka', 'RabbitMQ', 'Redis'] },
    { group: 'Cloud & Delivery', items: ['Docker', 'Kubernetes', 'OpenShift', 'Jenkins', 'AWS', 'GitHub Actions'] }
  ];

  readonly experience = [
    { period: 'Dec\u00a02023\u00a0— Nov\u00a02026', company: 'PNC', role: 'Senior Java Full Stack Developer · Contractor', description: 'Commercial lending platforms built with Java, Spring Boot and Angular. Technical lead for a team of three developers, contributing across service design, production support and root-cause analysis. Led the Angular 8 to 21 migration of two applications and a shared library, improving application performance by 30%.', tags: ['Java 17 / 21', 'Spring Boot', 'Angular 8 → 21', 'Oracle', 'MongoDB'] },
    { period: 'Mar\u00a02023\u00a0— Oct\u00a02023', company: 'Ecera Systems LLC', role: 'Senior Software Engineer', description: 'Developed full-stack applications and REST services, implementing secure APIs and cloud-integrated features.', tags: ['Spring Boot', 'Angular', 'AWS', 'JWT', 'Hibernate'] },
    { period: 'Oct\u00a02019\u00a0— Feb\u00a02023', company: 'Cisco', role: 'Senior Software Engineer · Consultant', description: 'Developed Java and Spring Boot microservices and Angular applications for internal enterprise use, and helped move legacy applications to microservices. Also built an Angular and Django data-mapping tool that generated Snowflake view SQL from source-to-target mappings and transformation rules.', tags: ['Java', 'Spring Boot', 'Angular', 'Django REST', 'Python', 'Snowflake', 'Jenkins'] },
    { period: 'Jan\u00a02017\u00a0— Sep\u00a02019', company: 'CodeFelix', role: 'Software Developer', description: 'Built responsive Angular applications with reusable components, along with the Java and Spring Boot REST services behind them. Optimized MySQL queries and set up Jenkins and Docker pipelines to automate builds and deployments.', tags: ['Angular', 'TypeScript', 'Java', 'Spring Boot', 'MySQL', 'Jenkins', 'Docker'] },
    { period: 'Jun\u00a02016\u00a0— Dec\u00a02016', company: 'Verdurous', role: 'Software Developer', description: 'Designed and built responsive client websites, working directly with clients from requirements through delivery.', tags: ['JavaScript', 'jQuery', 'PHP', 'MySQL'] },
    { period: 'Jan\u00a02015\u00a0— Jan\u00a02016', company: 'Infineon Technologies', role: 'Junior Software Developer', description: 'Contributed to an internal document workflow and database application, working across the user interface and backend.', tags: ['Java', 'JavaScript', 'Zend Framework 2', 'MySQL'] },
    { period: 'Oct\u00a02012\u00a0— Apr\u00a02013', company: 'Continental Automotive', role: 'Software Development Intern', description: 'Developed GUI components for internal software tools and created MATLAB wrapper functions for Java methods.', tags: ['Java', 'MATLAB', 'C++', 'Qt'] }
  ];

  readonly projectPrinciples = [
    { n: '01', title: 'Async-first by design', body: 'Keep synchronous work at the edge. Use events and messages to decouple the purchase workflow.' },
    { n: '02', title: 'Protect scarce inventory', body: 'Treat contention and seat correctness as first-class design constraints during flash sales.' },
    { n: '03', title: 'Make failure recoverable', body: 'Explore sagas, outbox publishing, retries and observable service boundaries.' }
  ];

  closeMenu(): void { this.menuOpen = false; }
}
