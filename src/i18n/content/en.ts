import type { SiteContent } from './types'

// Source of truth: LaTeX CV (lebenslauf/main.tex). This is a translation of de.ts, keep both in sync.
export const content: SiteContent = {
  meta: {
    description:
      'Software engineer from Cologne with more than eight years of hands-on experience building web and backend applications with Java, Angular and C++ ' +
      "for energy research, public administration and logistics. Computer science studies with a bachelor's at RWTH Aachen and a master's at the University of Cologne.",
  },
  timeline: {
    experience: [
      {
        title: 'Software Engineer',
        subTitle: 'Infolytics AG, Cologne',
        dateFrom: 'October 2018',
        dateTo: 'Present',
        phases: [
          { from: '10/2018', label: 'Working student' },
          { from: '10/2022', label: 'Full-time' },
          { from: '04/2023', label: 'Part-time, 30 h/week (studies)' },
          { from: '01/2026', label: 'Full-time again' },
        ],
        bullets: [
          [
            { text: 'Projects: ', strong: true },
            {
              text: 'WiValdi sensor data platform',
              link: 'wind-energy-platform',
            },
            { text: ', ' },
            {
              text: 'public administration application',
              link: 'public-sector-platform',
            },
            { text: ', ' },
            {
              text: 'PROFI feasibility study',
              link: 'profi-feasibility-study',
            },
            { text: ', ' },
            { text: 'document archive', link: 'logistics-project' },
          ],
          [
            {
              text: 'Requirements workshops with customers and technical effort estimates for bids',
            },
          ],
          [
            { text: 'Development of backends in ' },
            { text: 'Java', italic: true },
            { text: ' (' },
            { text: 'Spring Boot', italic: true },
            { text: ', ' },
            { text: 'Hibernate', italic: true },
            { text: ') and ' },
            { text: 'C++', italic: true },
            { text: ' (' },
            { text: 'Boost.Asio', italic: true },
            { text: ') as well as web applications with ' },
            { text: 'Angular', italic: true },
          ],
          [
            {
              text: 'As-is analysis of legacy systems and development of modernization strategies',
            },
          ],
          [
            { text: 'Design of CI/CD pipelines (' },
            { text: 'GitLab CI/CD', italic: true },
            { text: ', ' },
            { text: 'GitHub Actions', italic: true },
            { text: ') and GitOps deployments (' },
            { text: 'Argo CD', italic: true },
            { text: ') on ' },
            { text: 'OpenShift', italic: true },
          ],
          [
            { text: 'Provisioning and configuration of virtual machines (' },
            { text: 'Proxmox', italic: true },
            { text: ', ' },
            { text: 'Ansible', italic: true },
            { text: ') and local development environments (' },
            { text: 'Tilt', italic: true },
            { text: ')' },
          ],
          [
            {
              text: 'Mentoring of apprentices and onboarding of new employees',
            },
          ],
          [
            {
              text: 'Internal workshops and talks on agentic coding, building agent skills, subagents and AGENTS.md files',
            },
          ],
        ],
      },
    ],
    internships: [
      {
        title: "Master's Thesis",
        subTitle:
          'German Aerospace Center (DLR) · Institute for Software Technology, Cologne',
        dateFrom: 'April 2025',
        dateTo: 'December 2025',
        bullets: [
          [
            { text: 'Title: ', strong: true },
            {
              text: 'A Unifying Framework for Provisioning and Executing Computational Tools across Heterogeneous Computing Environments',
              link: 'master-thesis',
            },
          ],
          [
            {
              text: 'Design of a framework for platform-independent execution of research software via a unified REST API',
            },
          ],
          [
            {
              text: 'Development of a central coordinator with tool registry and job control (Kotlin, Quarkus)',
            },
          ],
          [
            {
              text: 'Development of execution agents with platform adapters for Windows, Linux, Kubernetes and Slurm (Go)',
            },
          ],
          [
            {
              text: 'Pilot operation in another DLR project and further development by DLR',
            },
          ],
          [
            {
              text: 'Publication of the results as a scientific paper (in preparation)',
            },
          ],
        ],
      },
      {
        title: "Bachelor's Thesis in the AIxCell Research Project",
        subTitle: 'Fraunhofer IPT, Aachen',
        dateFrom: 'March 2022',
        dateTo: 'November 2022',
        bullets: [
          [
            { text: 'Title: ', strong: true },
            {
              text: 'Development and Deployment of a Cloud-Based System Architecture for Domain-Specific AutoML Systems',
              link: 'bachelor-thesis',
            },
          ],
          [
            {
              text: 'Moving an existing automated machine learning (AutoML) pipeline to the cloud. After submitting the thesis (09/2022), part-time work until the end of the project',
            },
          ],
          [
            {
              text: 'Design and deployment of an AutoML cloud architecture on Kubernetes (Oracle Cloud)',
            },
          ],
          [
            {
              text: 'Implementation of a backend prototype (NestJS) for pipeline execution and labeling',
            },
          ],
          [
            {
              text: 'Development of a demonstrator (React, ASP.NET Core) for managing research data',
            },
          ],
        ],
      },
      {
        title: 'Internship',
        subTitle: 'Infolytics AG, Cologne',
        dateFrom: 'July 2018',
        dateTo: 'September 2018',
        bullets: [
          [
            { text: 'Work on the ' },
            { text: 'sensor data platform', link: 'wind-energy-platform' },
            {
              text: ' of the DFWind joint project (German research platform for wind energy), phase 2',
            },
          ],
          [
            { text: 'Implementation of a binary network protocol as a ' },
            { text: 'Java', italic: true },
            { text: ' library for unit tests and test data generation' },
          ],
          [
            {
              text: 'Simulation of measurement stations on microcontrollers (',
            },
            { text: 'C++', italic: true },
            { text: ') as a data source for platform tests' },
          ],
          [
            {
              text: 'Co-development of a full-stack application for sensor management, including the REST interfaces (',
            },
            { text: 'Jersey', italic: true },
            { text: ', ' },
            { text: 'Jetty', italic: true },
            { text: ')' },
          ],
        ],
      },
    ],
    education: [
      {
        title: 'Master of Science in Computer Science, with distinction',
        subTitle: 'University of Cologne',
        dateFrom: 'April 2023',
        dateTo: 'December 2025',
        bullets: [
          [
            { text: 'Focus: ', strong: true },
            { text: 'Development of software-intensive systems' },
          ],
          [
            { text: 'Supplementary area: ', strong: true },
            { text: 'Scientific computing and high-performance computing' },
          ],
          [
            { text: 'Application field: ', strong: true },
            { text: 'Digital Humanities' },
          ],
        ],
      },
      {
        title: 'Bachelor of Science in Computer Science',
        subTitle: 'RWTH Aachen University',
        dateFrom: 'October 2018',
        dateTo: 'September 2022',
        bullets: [
          [
            { text: 'Electives: ', strong: true },
            {
              text: 'Software engineering, system design, internet technologies',
            },
          ],
          [
            { text: 'Minor: ', strong: true },
            { text: 'Business administration' },
          ],
        ],
      },
      {
        title:
          'IT Assistant with General University Entrance Qualification (Abitur)',
        subTitle: 'Georg-Simon-Ohm-Berufskolleg, Cologne',
        dateFrom: 'August 2015',
        dateTo: 'June 2018',
        bullets: [
          [
            { text: 'Advanced courses: ', strong: true },
            { text: 'Mathematics and Technical Computer Science' },
          ],
        ],
      },
    ],
  },
  projects: {
    nonCommercial: [
      {
        slug: 'master-thesis',
        heading:
          "Master's Thesis: Framework for Heterogeneous Computing Environments",
        subTitle:
          'German Aerospace Center (DLR) · Institute for Software Technology',
        dateFrom: 'April 2025',
        dateTo: 'December 2025',
        bullets: [
          [
            {
              text: 'Development of a central coordinator with tool registry and job control (',
            },
            { text: 'Kotlin', italic: true },
            { text: ', ' },
            { text: 'Quarkus', italic: true },
            { text: ')' },
          ],
          [
            {
              text: 'Development of execution agents with platform adapters for Windows, Linux, Kubernetes and Slurm (',
            },
            { text: 'Go', italic: true },
            { text: ')' },
          ],
          [
            {
              text: 'Pilot operation in another DLR project and further development by DLR',
            },
          ],
          [
            {
              text: 'Publication of the results as a scientific paper (in preparation)',
            },
          ],
        ],
        title:
          'A Unifying Framework for Provisioning and Executing Computational Tools across Heterogeneous Computing Environments',
        details: [
          'At DLR, research software runs on Windows and Linux machines, in Kubernetes clusters and on Slurm-based HPC systems. Each of these environments provisions and runs tools differently, so the same software has to be integrated separately for every platform.',
          'The goal of the thesis was a framework in which administrators register arbitrary command-line tools once, with typed arguments, and users then run them through a single REST API, no matter where they actually execute.',
          'I built a central coordinator in Kotlin with Quarkus that handles the tool registry and job control, plus execution agents written in Go. Through platform adapters, the agents translate a platform-independent tool description into the native format of Windows, Linux, Kubernetes and Slurm, so the same tool definition runs unchanged in every environment.',
          'The framework is in pilot use in another DLR project and is being developed further by DLR. A scientific paper on the results is in preparation.',
        ],
        skills: ['Kotlin', 'Quarkus', 'Go', 'REST', 'Kubernetes', 'Slurm'],
      },
      {
        slug: 'bachelor-thesis',
        heading: "Bachelor's Thesis: AutoML in the Cloud (AIxCell)",
        subTitle: 'Fraunhofer IPT',
        dateFrom: 'March 2022',
        dateTo: 'November 2022',
        bullets: [
          [
            {
              text: 'Design and deployment of an AutoML cloud architecture on ',
            },
            { text: 'Kubernetes', italic: true },
            { text: ' (' },
            { text: 'Oracle Cloud', italic: true },
            { text: ')' },
          ],
          [
            { text: 'Implementation of a backend prototype (' },
            { text: 'NestJS', italic: true },
            { text: ') for pipeline execution and labeling' },
          ],
          [
            { text: 'Development of a demonstrator (' },
            { text: 'React', italic: true },
            { text: ', ' },
            { text: 'ASP.NET Core', italic: true },
            { text: ') for managing research data' },
          ],
        ],
        title:
          'Development and Deployment of a Cloud-Based System Architecture for Domain-Specific AutoML Systems',
        details: [
          'In the AIxCell research project at Fraunhofer IPT, the automated machine learning (AutoML) pipeline only ran locally. It was hard to scale, and other project partners could barely use it.',
          'After analyzing the existing local setup, I designed a cloud architecture and deployed it on Kubernetes in Oracle Cloud (OKE), with the ML pipelines running as Kubernetes tasks.',
          'On top of that I built a NestJS backend prototype for starting and monitoring pipelines and reporting their results back to the frontend. I extended the existing React application with image upload and image annotation via Label Studio, and built a demonstrator with React and ASP.NET Core for managing research data.',
          'After submitting the thesis (09/2022), I kept working on the project part-time until it ended.',
        ],
        skills: [
          'Kubernetes',
          'Oracle Cloud (OCI)',
          'NestJS',
          'React',
          'ASP.NET Core',
        ],
      },
    ],
    commercial: [
      {
        slug: 'wind-energy-platform',
        heading:
          'Sensor Data Platform for the WiValdi Wind Energy Research Park',
        subTitle: 'Infolytics AG · Client: DLR, DFWind joint project',
        dateFrom: 'July 2018',
        dateTo: 'Present',
        bullets: [
          [
            {
              text: 'Overall technical responsibility for further development and support of the platform since 01/2026',
            },
          ],
          [
            { text: 'Migration of data storage from ' },
            { text: 'SAP MaxDB', italic: true },
            { text: ' to ' },
            { text: 'PostgreSQL 18', italic: true },
            { text: ', including several billion records' },
          ],
          [
            {
              text: 'Incremental modernization of two legacy web applications from ',
            },
            { text: 'jQuery', italic: true },
            { text: ' to ' },
            { text: 'Angular 21', italic: true },
            { text: ' without service interruption' },
          ],
          [
            {
              text: 'Aggregation and export sped up by more than a factor of 4 through asynchronous prefetching and multithreading',
            },
          ],
          [
            {
              text: 'Analysis and resolution of hard-to-reproduce memory leaks and network protocol errors in production',
            },
          ],
        ],
        details: [
          'Distributed data platform for collecting, storing and analyzing measurement data from more than 2,000 sensors.',
        ],
        skills: [
          'C++17',
          'Boost.Asio',
          'unixODBC',
          'Thread-Pools',
          'NetCDF',
          'Java 17',
          'Jetty',
          'SAP MaxDB',
          'PostgreSQL 18',
          'Angular 21',
          'jQuery',
          'Valgrind',
          'Wireshark',
        ],
      },
      {
        slug: 'public-sector-platform',
        heading: 'Public Administration Application',
        subTitle: 'Infolytics AG · Client: state authorities',
        dateFrom: 'November 2025',
        dateTo: 'Present',
        bullets: [
          [
            {
              text: 'Independent design and implementation of two new business modules (microservices)',
            },
          ],
          [
            {
              text: 'Agentic coding with ',
            },
            { text: 'Claude Code', italic: true },
            {
              text: ' across frontend and backend, plus introduction of AI code reviews in the CI/CD pipeline',
            },
          ],
          [
            { text: 'Maintenance of the GitOps deployment (' },
            { text: 'Argo CD', italic: true },
            { text: ', ' },
            { text: 'Helm', italic: true },
            { text: ') on ' },
            { text: 'OpenShift', italic: true },
          ],
          [
            {
              text: 'Iterative requirements gathering with clients and case workers in two-week sprints',
            },
          ],
          [
            {
              text: 'Design and implementation of the role- and group-based permission model of the modules',
            },
          ],
          [
            { text: 'Integration of ' },
            { text: 'FIT-Connect', italic: true },
            {
              text: ' for applications under the German Online Access Act (OZG) in coordination with the service providers',
            },
          ],
          [
            {
              text: 'Automated integration tests against containerized databases with ',
            },
            { text: 'Testcontainers', italic: true },
          ],
        ],
        details: [
          'Replacement of an Oracle Forms system with a web application for processing applications.',
        ],
        skills: [
          'Java 21',
          'Spring Boot 3',
          'JPA/Hibernate',
          'Flyway',
          'Oracle',
          'Angular 21',
          'JUnit',
          'Testcontainers',
          'FIT-Connect',
          'Docker',
          'Helm',
          'Argo CD',
          'OpenShift',
        ],
      },
      {
        slug: 'profi-feasibility-study',
        heading:
          'Feasibility Study for Migrating the PROFI Funding Management System',
        subTitle: 'Infolytics AG · Client: DLR',
        dateFrom: 'September 2026',
        dateTo: 'December 2026',
        bullets: [
          [
            {
              text: 'Preparation and facilitation of on-site workshops analysing the application, processes and IT skills',
            },
          ],
          [
            {
              text: 'Development of several options and a transition plan as a basis for decision-making',
            },
          ],
          [
            { text: 'Proof of concept for embedding ' },
            { text: 'Vaadin Flow', italic: true },
            { text: ' views in ' },
            { text: 'Oracle Forms', italic: true },
          ],
        ],
        details: [
          'Assessment of a gradual move from Oracle Forms to a successor technology.',
        ],
        skills: ['Oracle Forms', 'Java', 'Vaadin Flow'],
      },
      {
        slug: 'logistics-project',
        heading: 'Document Archive',
        subTitle: 'Infolytics AG · Client: international logistics provider',
        dateFrom: 'August 2023',
        dateTo: 'December 2024',
        bullets: [
          [
            { text: 'Rebuild of the frontend (' },
            { text: 'Angular', italic: true },
            { text: ', ' },
            { text: 'NgRx', italic: true },
            { text: ') for an existing microservice architecture' },
          ],
          [
            { text: 'Single sign-on integration via ' },
            { text: 'Microsoft Entra ID', italic: true },
          ],
          [
            { text: 'Setup of quality assurance with ' },
            { text: 'Husky', italic: true },
            { text: ' hooks, CI pipeline and ' },
            { text: 'Playwright', italic: true },
            { text: ' regression tests' },
          ],
        ],
        details: [
          'Customer portal for storing, managing and requesting documents.',
        ],
        skills: [
          'Angular 17',
          'NgRx',
          'Playwright',
          'Husky',
          'Entra ID',
          'OIDC',
        ],
      },
    ],
  },
}
