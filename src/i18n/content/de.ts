import type { SiteContent } from './types'

// Source of truth: LaTeX CV (lebenslauf/main.tex). Change there first, then mirror here.
export const content: SiteContent = {
  meta: {
    description:
      'Software Engineer aus Köln mit über acht Jahren Praxiserfahrung in der Entwicklung von Web- und Backend-Anwendungen mit Java, Angular und C++ ' +
      'für Energieforschung, öffentliche Verwaltung und Logistik. Informatikstudium mit Bachelor an der RWTH Aachen und Master an der Universität zu Köln.',
  },
  timeline: {
    experience: [
      {
        title: 'Software Engineer',
        subTitle: 'Infolytics AG, Köln',
        dateFrom: 'Oktober 2018',
        dateTo: 'Heute',
        phases: [
          { from: '10/2018', label: 'Werkstudent' },
          { from: '10/2022', label: 'Vollzeit' },
          { from: '04/2023', label: 'Teilzeit, 30 Std./Woche (Studium)' },
          { from: '01/2026', label: 'wieder Vollzeit' },
        ],
        bullets: [
          [
            { text: 'Projekte: ', strong: true },
            {
              text: 'Sensordatenplattform WiValdi',
              link: 'wind-energy-platform',
            },
            { text: ', ' },
            {
              text: 'Fachanwendung für die öffentliche Verwaltung',
              link: 'public-sector-platform',
            },
            { text: ', ' },
            {
              text: 'Machbarkeitsstudie PROFI',
              link: 'profi-feasibility-study',
            },
            { text: ', ' },
            { text: 'Dokumentenarchiv', link: 'logistics-project' },
          ],
          [
            {
              text: 'Anforderungsworkshops mit Kunden und technische Aufwandsschätzungen für Angebote',
            },
          ],
          [
            { text: 'Entwicklung von Backends in ' },
            { text: 'Java', italic: true },
            { text: ' (' },
            { text: 'Spring Boot', italic: true },
            { text: ', ' },
            { text: 'Hibernate', italic: true },
            { text: ') und ' },
            { text: 'C++', italic: true },
            { text: ' (' },
            { text: 'Boost.Asio', italic: true },
            { text: ') sowie Webanwendungen mit ' },
            { text: 'Angular', italic: true },
          ],
          [
            {
              text: 'Ist-Analyse von Legacy-Systemen und Erarbeitung von Modernisierungsstrategien',
            },
          ],
          [
            { text: 'Konzeption von CI/CD-Pipelines (' },
            { text: 'GitLab CI/CD', italic: true },
            { text: ', ' },
            { text: 'GitHub Actions', italic: true },
            { text: ') und GitOps-Deployments (' },
            { text: 'Argo CD', italic: true },
            { text: ') auf ' },
            { text: 'OpenShift', italic: true },
          ],
          [
            {
              text: 'Provisionierung und Konfiguration virtueller Maschinen (',
            },
            { text: 'Proxmox', italic: true },
            { text: ', ' },
            { text: 'Ansible', italic: true },
            { text: ') sowie lokaler Entwicklungsumgebungen (' },
            { text: 'Tilt', italic: true },
            { text: ')' },
          ],
          [
            {
              text: 'Mentoring von Auszubildenden und Einarbeitung neuer Mitarbeiter',
            },
          ],
          [
            {
              text: 'Interne Workshops und Vorträge zu Agentic Coding, Erstellung von Agent Skills, Subagents und AGENTS.md',
            },
          ],
        ],
      },
    ],
    internships: [
      {
        title: 'Masterarbeit',
        subTitle:
          'Deutsches Zentrum für Luft- und Raumfahrt (DLR) · Institut für Softwaretechnologie, Köln',
        dateFrom: 'April 2025',
        dateTo: 'Dezember 2025',
        bullets: [
          [
            { text: 'Titel: ', strong: true },
            {
              text: 'A Unifying Framework for Provisioning and Executing Computational Tools across Heterogeneous Computing Environments',
              link: 'master-thesis',
            },
          ],
          [
            {
              text: 'Konzeption eines Frameworks für die plattformunabhängige Ausführung von Forschungssoftware über eine einheitliche REST-API',
            },
          ],
          [
            {
              text: 'Entwicklung eines zentralen Koordinators mit Tool-Registry und Job-Steuerung (Kotlin, Quarkus)',
            },
          ],
          [
            {
              text: 'Entwicklung von Execution-Agents mit Plattformadaptern für Windows, Linux, Kubernetes und Slurm (Go)',
            },
          ],
          [
            {
              text: 'Pilotbetrieb in einem weiteren DLR-Projekt sowie Weiterentwicklung durch das DLR',
            },
          ],
          [
            {
              text: 'Wissenschaftliche Veröffentlichung zu den Ergebnissen (in Vorbereitung)',
            },
          ],
        ],
      },
      {
        title: 'Bachelorarbeit im Forschungsprojekt AIxCell',
        subTitle: 'Fraunhofer IPT, Aachen',
        dateFrom: 'März 2022',
        dateTo: 'November 2022',
        bullets: [
          [
            { text: 'Titel: ', strong: true },
            {
              text: 'Development and Deployment of a Cloud-Based System Architecture for Domain-Specific AutoML Systems',
              link: 'bachelor-thesis',
            },
          ],
          [
            {
              text: 'Überführung einer bestehenden Pipeline für automatisiertes maschinelles Lernen (AutoML) in die Cloud. Nach Abgabe der Arbeit (09/2022) nebenberufliche Mitarbeit bis Projektende',
            },
          ],
          [
            {
              text: 'Konzeption und Bereitstellung einer AutoML-Cloud-Architektur auf Kubernetes (Oracle Cloud)',
            },
          ],
          [
            {
              text: 'Umsetzung eines Backend-Prototyps (NestJS) für Pipeline-Ausführung und Labeling',
            },
          ],
          [
            {
              text: 'Entwicklung eines Demonstrators (React, ASP.NET Core) zur Verwaltung von Forschungsdaten',
            },
          ],
        ],
      },
      {
        title: 'Praktikum',
        subTitle: 'Infolytics AG, Köln',
        dateFrom: 'Juli 2018',
        dateTo: 'September 2018',
        bullets: [
          [
            { text: 'Mitarbeit an der ' },
            { text: 'Sensordatenplattform', link: 'wind-energy-platform' },
            {
              text: ' des Verbundprojekts DFWind (Deutsche Forschungsplattform für Windenergie), Phase 2',
            },
          ],
          [
            { text: 'Implementierung eines binären Netzwerkprotokolls als ' },
            { text: 'Java', italic: true },
            { text: '-Bibliothek für Unit-Tests und Testdatengenerierung' },
          ],
          [
            { text: 'Simulation von Messstationen auf Mikrocontrollern (' },
            { text: 'C++', italic: true },
            { text: ') als Datenquelle für Plattformtests' },
          ],
          [
            {
              text: 'Mitentwicklung einer Full-Stack-Anwendung zur Sensorverwaltung, u. a. der REST-Schnittstellen (',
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
        title: 'Master of Science in Informatik, mit Auszeichnung',
        subTitle: 'Universität zu Köln',
        dateFrom: 'April 2023',
        dateTo: 'Dezember 2025',
        bullets: [
          [
            { text: 'Schwerpunkt: ', strong: true },
            { text: 'Entwicklung softwareintensiver Systeme' },
          ],
          [
            { text: 'Ergänzungsbereich: ', strong: true },
            { text: 'Wissenschaftliches Rechnen und Hochleistungsrechnen' },
          ],
          [
            { text: 'Anwendungsfeld: ', strong: true },
            { text: 'Digital Humanities' },
          ],
        ],
      },
      {
        title: 'Bachelor of Science in Informatik',
        subTitle: 'RWTH Aachen',
        dateFrom: 'Oktober 2018',
        dateTo: 'September 2022',
        bullets: [
          [
            { text: 'Wahlbereiche: ', strong: true },
            { text: 'Softwareentwicklung, Systemdesign, Internettechnologien' },
          ],
          [
            { text: 'Anwendungsfach: ', strong: true },
            { text: 'Betriebswirtschaftslehre' },
          ],
        ],
      },
      {
        title:
          'Informationstechnischer Assistent mit allgemeiner Hochschulreife',
        subTitle: 'Georg-Simon-Ohm-Berufskolleg, Köln',
        dateFrom: 'August 2015',
        dateTo: 'Juni 2018',
        bullets: [
          [
            { text: 'Leistungskurse: ', strong: true },
            { text: 'Mathematik und Technische Informatik' },
          ],
        ],
      },
    ],
  },
  projects: {
    nonCommercial: [
      {
        slug: 'master-thesis',
        heading: 'Masterarbeit: Framework für heterogene Ausführungsumgebungen',
        subTitle:
          'Deutsches Zentrum für Luft- und Raumfahrt (DLR) · Institut für Softwaretechnologie',
        dateFrom: 'April 2025',
        dateTo: 'Dezember 2025',
        bullets: [
          [
            {
              text: 'Entwicklung eines zentralen Koordinators mit Tool-Registry und Job-Steuerung (',
            },
            { text: 'Kotlin', italic: true },
            { text: ', ' },
            { text: 'Quarkus', italic: true },
            { text: ')' },
          ],
          [
            {
              text: 'Entwicklung von Execution-Agents mit Plattformadaptern für Windows, Linux, Kubernetes und Slurm (',
            },
            { text: 'Go', italic: true },
            { text: ')' },
          ],
          [
            {
              text: 'Pilotbetrieb in einem weiteren DLR-Projekt sowie Weiterentwicklung durch das DLR',
            },
          ],
          [
            {
              text: 'Wissenschaftliche Veröffentlichung zu den Ergebnissen (in Vorbereitung)',
            },
          ],
        ],
        title:
          'A Unifying Framework for Provisioning and Executing Computational Tools across Heterogeneous Computing Environments',
        details: [
          'Forschungssoftware läuft am DLR auf Windows- und Linux-Rechnern, in Kubernetes-Clustern und auf Slurm-basierten HPC-Systemen. Jede dieser Umgebungen stellt Tools anders bereit und führt sie anders aus, deshalb muss dieselbe Software für jede Plattform separat eingebunden werden.',
          'Ziel der Arbeit war ein Framework, bei dem Administratoren beliebige Kommandozeilen-Tools einmalig mit typisierten Argumenten registrieren und Nutzer sie anschließend über eine einheitliche REST-API ausführen, egal wo die Tools am Ende laufen.',
          'Umgesetzt habe ich dafür einen zentralen Koordinator in Kotlin mit Quarkus, der Tool-Registry und Job-Steuerung übernimmt, sowie Execution-Agents in Go. Die Agents übersetzen eine plattformunabhängige Tool-Beschreibung über Plattformadapter in das native Format von Windows, Linux, Kubernetes und Slurm, sodass dieselbe Tool-Definition unverändert in allen Umgebungen läuft.',
          'Das Framework ist in einem weiteren DLR-Projekt im Pilotbetrieb und wird vom DLR weiterentwickelt. Eine wissenschaftliche Veröffentlichung zu den Ergebnissen ist in Vorbereitung.',
        ],
        skills: ['Kotlin', 'Quarkus', 'Go', 'REST', 'Kubernetes', 'Slurm'],
      },
      {
        slug: 'bachelor-thesis',
        heading: 'Bachelorarbeit: AutoML in der Cloud (AIxCell)',
        subTitle: 'Fraunhofer IPT',
        dateFrom: 'März 2022',
        dateTo: 'November 2022',
        bullets: [
          [
            {
              text: 'Konzeption und Bereitstellung einer AutoML-Cloud-Architektur auf ',
            },
            { text: 'Kubernetes', italic: true },
            { text: ' (' },
            { text: 'Oracle Cloud', italic: true },
            { text: ')' },
          ],
          [
            { text: 'Umsetzung eines Backend-Prototyps (' },
            { text: 'NestJS', italic: true },
            { text: ') für Pipeline-Ausführung und Labeling' },
          ],
          [
            { text: 'Entwicklung eines Demonstrators (' },
            { text: 'React', italic: true },
            { text: ', ' },
            { text: 'ASP.NET Core', italic: true },
            { text: ') zur Verwaltung von Forschungsdaten' },
          ],
        ],
        title:
          'Development and Deployment of a Cloud-Based System Architecture for Domain-Specific AutoML Systems',
        details: [
          'Im Forschungsprojekt AIxCell am Fraunhofer IPT lief die Pipeline für automatisiertes maschinelles Lernen (AutoML) nur lokal. Sie ließ sich deshalb schlecht skalieren, und andere Projektpartner konnten sie kaum nutzen.',
          'Nach einer Analyse der bestehenden lokalen Umgebung habe ich eine Cloud-Architektur entworfen und auf Kubernetes in der Oracle Cloud (OKE) bereitgestellt, in der die ML-Pipelines als Kubernetes-Tasks laufen.',
          'Dazu habe ich einen Backend-Prototyp mit NestJS entwickelt, über den sich Pipelines starten und überwachen lassen und der die Ergebnisse an das Frontend zurückmeldet. Die bestehende React-Anwendung habe ich um Bild-Upload und Bildannotation über Label Studio erweitert. Außerdem entstand ein Demonstrator mit React und ASP.NET Core zur Verwaltung von Forschungsdaten.',
          'Nach Abgabe der Arbeit (09/2022) habe ich bis zum Projektende nebenberuflich weiter mitgearbeitet.',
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
          'Sensordatenplattform für den Forschungspark Windenergie WiValdi',
        subTitle: 'Infolytics AG · Auftraggeber: DLR, Verbundprojekt DFWind',
        dateFrom: 'Juli 2018',
        dateTo: 'Heute',
        bullets: [
          [
            {
              text: 'Übernahme der technischen Gesamtverantwortung für Weiterentwicklung und Support der Plattform seit 01/2026',
            },
          ],
          [
            { text: 'Umstellung der Datenhaltung von ' },
            { text: 'SAP MaxDB', italic: true },
            { text: ' auf ' },
            { text: 'PostgreSQL 18', italic: true },
            { text: ', inkl. Migration mehrerer Milliarden Datensätze' },
          ],
          [
            {
              text: 'Schrittweise Modernisierung zweier Legacy-Webanwendungen von ',
            },
            { text: 'jQuery', italic: true },
            { text: ' auf ' },
            { text: 'Angular 21', italic: true },
            { text: ' ohne Betriebsunterbrechung' },
          ],
          [
            {
              text: 'Beschleunigung von Aggregation und Export um mehr als Faktor 4 durch asynchrones Prefetching und Multithreading',
            },
          ],
          [
            {
              text: 'Analyse und Behebung schwer reproduzierbarer Speicherlecks und Netzwerkprotokollfehler im Produktivbetrieb',
            },
          ],
        ],
        details: [
          'Verteilte Datenplattform zur Erfassung, Speicherung und Auswertung der Messdaten von über 2.000 Sensoren.',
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
        heading: 'Fachanwendung für die öffentliche Verwaltung',
        subTitle: 'Infolytics AG · Auftraggeber: Landesbehörden',
        dateFrom: 'November 2025',
        dateTo: 'Heute',
        bullets: [
          [
            {
              text: 'Eigenverantwortliche Konzeption und Umsetzung zweier neuer Fachmodule (Microservices)',
            },
          ],
          [
            {
              text: 'Einsatz von Agentic Coding mit ',
            },
            { text: 'Claude Code', italic: true },
            {
              text: ' in Frontend und Backend sowie Einführung von KI-Code-Reviews in der CI/CD-Pipeline',
            },
          ],
          [
            { text: 'Pflege des GitOps-Deployments (' },
            { text: 'Argo CD', italic: true },
            { text: ', ' },
            { text: 'Helm', italic: true },
            { text: ') auf ' },
            { text: 'OpenShift', italic: true },
          ],
          [
            {
              text: 'Iterative Anforderungserhebung mit Auftraggebern und Sachbearbeitern in zweiwöchigen Sprints',
            },
          ],
          [
            {
              text: 'Entwurf und Umsetzung des rollen- und gruppenbasierten Berechtigungsmodells der Fachmodule',
            },
          ],
          [
            { text: 'Anbindung von ' },
            { text: 'FIT-Connect', italic: true },
            {
              text: ' für Anträge nach dem Onlinezugangsgesetz (OZG) in Abstimmung mit den Dienstanbietern',
            },
          ],
          [
            {
              text: 'Aufbau automatisierter Integrationstests gegen containerisierte Datenbanken mit ',
            },
            { text: 'Testcontainers', italic: true },
          ],
        ],
        details: [
          'Ablösung eines Oracle-Forms-Systems durch eine Webanwendung zur Antragsbearbeitung.',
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
          'Machbarkeitsstudie zur Migration des Fördermanagementsystems PROFI',
        subTitle: 'Infolytics AG · Auftraggeber: DLR',
        dateFrom: 'September 2026',
        dateTo: 'Dezember 2026',
        bullets: [
          [
            {
              text: 'Vorbereitung und Durchführung von Vor-Ort-Workshops zur Bestandsanalyse von Anwendung, Prozessen und IT-Kompetenzen',
            },
          ],
          [
            {
              text: 'Erarbeitung mehrerer Handlungsoptionen und eines Übergangsplans als Entscheidungsgrundlage',
            },
          ],
          [
            { text: 'Proof of Concept zur Einbettung von ' },
            { text: 'Vaadin Flow', italic: true },
            { text: '-Ansichten in ' },
            { text: 'Oracle Forms', italic: true },
          ],
        ],
        details: [
          'Bewertung eines schrittweisen Umstiegs von Oracle Forms auf eine Nachfolgetechnologie.',
        ],
        skills: ['Oracle Forms', 'Java', 'Vaadin Flow'],
      },
      {
        slug: 'logistics-project',
        heading: 'Dokumentenarchiv',
        subTitle:
          'Infolytics AG · Auftraggeber: internationaler Logistikdienstleister',
        dateFrom: 'August 2023',
        dateTo: 'Dezember 2024',
        bullets: [
          [
            { text: 'Neuaufbau des Frontends (' },
            { text: 'Angular', italic: true },
            { text: ', ' },
            { text: 'NgRx', italic: true },
            { text: ') für eine bestehende Microservice-Architektur' },
          ],
          [
            { text: 'Integration von Single Sign-On über ' },
            { text: 'Microsoft Entra ID', italic: true },
          ],
          [
            { text: 'Aufbau der Qualitätssicherung mit ' },
            { text: 'Husky', italic: true },
            { text: '-Hooks, CI-Pipeline und ' },
            { text: 'Playwright', italic: true },
            { text: '-Regressionstests' },
          ],
        ],
        details: [
          'Kundenportal zur Einlagerung, Verwaltung und Anforderung von Dokumenten.',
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
