import { Component } from '@angular/core';
import { techIcons } from './tech-icons';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {
  menuOpen = false;
  readonly icons = techIcons;

  readonly skills = [
    { group: 'Backend', items: ['Java 17 / 21', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'Microservices', 'REST APIs'] },
    { group: 'Frontend', items: ['Angular', 'TypeScript', 'RxJS', 'NgRx', 'JavaScript', 'SCSS'] },
    { group: 'Data and messaging', items: ['Oracle', 'PostgreSQL', 'MongoDB', 'Kafka', 'RabbitMQ', 'Redis'] },
    { group: 'Cloud and delivery', items: ['Docker', 'Kubernetes', 'OpenShift', 'Jenkins', 'AWS', 'GitHub Actions'] }
  ];

  readonly experience = [
    {
      period: 'Dec 2023 – Nov 2026', company: 'PNC', role: 'Senior Java Full Stack Developer · Contractor',
      highlight: 'Led an Angular 8 → 21 migration that improved application performance by 30%',
      description: 'Commercial lending platforms built with Java, Spring Boot and Angular. Technical lead for a team of three developers, contributing across service design, production support and root-cause analysis. The migration covered two applications and a shared library.',
      tags: ['Java 17 / 21', 'Spring Boot', 'Angular 8 → 21', 'Oracle', 'MongoDB']
    },
    {
      period: 'Mar 2023 – Oct 2023', company: 'Ecera Systems LLC', role: 'Senior Software Engineer',
      highlight: 'Built full-stack applications with APIs secured by Spring Security and JWT',
      description: 'Developed full-stack applications and REST services, implementing secure APIs and cloud-integrated features on AWS.',
      tags: ['Spring Boot', 'Angular', 'AWS', 'JWT', 'Hibernate']
    },
    {
      period: 'Oct 2019 – Feb 2023', company: 'Cisco', role: 'Senior Software Engineer · Consultant',
      highlight: 'Built a tool that generates Snowflake SQL from data mappings',
      description: 'Developed Java and Spring Boot microservices and Angular applications for internal enterprise use, and helped move legacy applications to microservices. The Angular and Django data-mapping tool turned source-to-target mappings and transformation rules into Snowflake view SQL.',
      tags: ['Java', 'Spring Boot', 'Angular', 'Django REST', 'Python', 'Snowflake', 'Jenkins']
    },
    {
      period: 'Jan 2017 – Sep 2019', company: 'CodeFelix', role: 'Software Developer',
      highlight: 'Built Angular applications and the Spring Boot services behind them',
      description: 'Developed responsive interfaces with reusable components, along with Java and Spring Boot REST services. Optimized MySQL queries and set up Jenkins and Docker pipelines to automate builds and deployments.',
      tags: ['Angular', 'TypeScript', 'Java', 'Spring Boot', 'MySQL', 'Jenkins', 'Docker']
    },
    {
      period: 'Jun 2016 – Dec 2016', company: 'Verdurous', role: 'Software Developer',
      highlight: 'Built client websites from requirements through delivery',
      description: 'Designed and built responsive websites, working directly with clients to gather requirements and incorporate feedback.',
      tags: ['JavaScript', 'jQuery', 'PHP', 'MySQL']
    },
    {
      period: 'Jan 2015 – Jan 2016', company: 'Infineon Technologies', role: 'Junior Software Developer',
      highlight: 'Worked on an internal document workflow application',
      description: 'Contributed to a document workflow and database application, working across the user interface and backend.',
      tags: ['Java', 'JavaScript', 'Zend Framework 2', 'MySQL']
    },
    {
      period: 'Oct 2012 – Apr 2013', company: 'Continental Automotive', role: 'Software Development Intern',
      highlight: 'Built GUI components for internal software tools',
      description: 'Developed GUI components and created MATLAB wrapper functions for Java methods.',
      tags: ['Java', 'MATLAB', 'C++', 'Qt']
    }
  ];

  // Keep in step with the progress list in the TicketForge README.
  readonly ticketforge = {
    repo: 'https://github.com/vikranthreddy/ticketforge',
    services: [
      { status: 'done', name: 'auth-server', detail: 'OAuth2 / OIDC, roles, PKCE client' },
      { status: 'done', name: 'api-gateway', detail: 'Routing, JWT validation, correlation IDs' },
      { status: 'next', name: 'event-catalog', detail: 'Events, venues and pricing' },
      { status: 'planned', name: 'inventory', detail: 'Seats and time-limited holds' },
      { status: 'planned', name: 'queue', detail: 'Waiting room for flash sales' },
      { status: 'planned', name: 'order', detail: 'Order lifecycle and purchase saga' },
      { status: 'planned', name: 'payment', detail: 'Payment provider and refunds' },
      { status: 'planned', name: 'ticket', detail: 'Ticket and QR code generation' },
      { status: 'planned', name: 'notification', detail: 'Email and other messages' }
    ],
    decisions: [
      { id: '0002', title: 'Kafka for events, RabbitMQ for task queues', file: '0002-kafka-and-rabbitmq-roles.md' },
      { id: '0003', title: 'Orchestrated saga for purchases', file: '0003-orchestrated-saga.md' },
      { id: '0005', title: 'Outbox pattern for reliable publishing', file: '0005-outbox-pattern.md' },
      { id: '0008', title: 'One gateway for edge security', file: '0008-api-gateway.md' }
    ],
    tags: ['Java 21', 'Spring Boot 4', 'Spring Cloud Gateway', 'PostgreSQL', 'Redis']
  };

  closeMenu(): void { this.menuOpen = false; }
}
