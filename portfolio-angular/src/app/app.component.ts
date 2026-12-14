import { Component } from '@angular/core';
import { SystemMapComponent } from './system-map/system-map.component';
import { REPO_URL } from './system-map/system-map.data';
import { techIcons } from './tech-icons';

@Component({
  selector: 'app-root',
  imports: [SystemMapComponent],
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
      highlight: 'Designed and built 4 commercial lending microservices with Java 17/21 and Spring Boot',
      description: 'Technical lead for three developers: guided design decisions, mentored the team and reviewed code from onshore and offshore developers. Took part in design and release reviews with QA, Security, Architecture and Operations, and documented system architecture and dependencies. Built the services’ REST APIs from the ground up, designed the Oracle and PostgreSQL schemas, and secured them with Spring Security, OAuth2 and JWT, shipped on Docker, Kubernetes and OpenShift through Jenkins. Primary technical contact for production issues, tracing root causes with support and infrastructure teams. Also led the Angular 8 → 21 migration of two applications and a shared library.',
      tags: ['Java 17 / 21', 'Spring Boot', 'Spring Security', 'Microservices', 'Oracle', 'PostgreSQL', 'Kubernetes']
    },
    {
      period: 'Mar 2023 – Oct 2023', company: 'Ecera Systems LLC', role: 'Senior Software Engineer',
      highlight: 'Built full-stack applications with APIs secured by Spring Security and JWT',
      description: 'Developed full-stack applications and REST services, implementing secure APIs and cloud-integrated features on AWS.',
      tags: ['Spring Boot', 'Angular', 'AWS', 'JWT', 'Hibernate']
    },
    {
      period: 'Oct 2019 – Feb 2023', company: 'Cisco', role: 'Senior Software Engineer · Consultant',
      highlight: 'Automated Snowflake view SQL generation, cutting manual effort by about 95%',
      description: 'Worked across two enterprise projects. On the first, designed REST APIs and services with Java, Spring Boot, Spring Data JPA and Hibernate, added REST and SOAP integrations with other enterprise systems, and migrated legacy AngularJS applications to Angular. On the second, built a Django REST backend that generates Snowflake view SQL from user-defined mappings, reading source tables live from Oracle, PostgreSQL and MySQL, plus Angular screens for the mappings and a dashboard for monitoring Apache Airflow jobs.',
      tags: ['Java', 'Spring Boot', 'Python', 'Django REST', 'Angular', 'Snowflake', 'Oracle', 'PostgreSQL']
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

  // Service status lives in system-map.data.ts. Update the progress line in the template too.
  readonly ticketforge = {
    repo: REPO_URL,
    decisions: [
      { id: '0002', title: 'Kafka for events, RabbitMQ for task queues', file: '0002-kafka-and-rabbitmq-roles.md' },
      { id: '0003', title: 'Orchestrated saga for purchases', file: '0003-orchestrated-saga.md' },
      { id: '0005', title: 'Outbox pattern for reliable publishing', file: '0005-outbox-pattern.md' },
      { id: '0008', title: 'One gateway for edge security', file: '0008-api-gateway.md' },
      { id: '0009', title: 'Event lifecycle and ownership checks', file: '0009-event-catalog.md' }
    ],
    tags: ['Java 21', 'Spring Boot 4', 'Spring Cloud Gateway', 'PostgreSQL', 'Flyway', 'Testcontainers']
  };

  closeMenu(): void { this.menuOpen = false; }
}
