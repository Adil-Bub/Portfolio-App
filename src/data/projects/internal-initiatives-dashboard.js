import {LayoutDashboard} from 'lucide-react';

export default {
  slug: 'internal-initiatives-dashboard',
  number: '04',
  type: 'FULL-STACK DEVELOPMENT',
  title: 'Internal Initiatives & Performance Dashboard',
  summary:
    'A full-stack internal application for standardising project submissions, initiative-specific scoring, contribution tracking and performance analytics.',
  tags: [
    'React 18',
    'TypeScript',
    'Python Flask',
    'SQLAlchemy',
    'SQLite',
    'MUI X Charts',
    'Webpack',
    'Cloud Foundry'
  ],
  icon: LayoutDashboard,
  accent: 'peach',
  year: '2024',
  status: 'INTERNAL TOOL / PROTOTYPE',
  role: 'Full-Stack Developer',

  caseStudy: {
    sections: [
      {
        id: 'overview',
        eyebrow: '01 / OVERVIEW',
        title: 'A centralised system for initiative performance.',
        paragraphs: [
          'The Initiatives & Performance Dashboard is an internal full-stack web application for tracking organisational initiatives, project contributions and team performance.',
          'The application gives team members a single place to submit projects, associate contributors and initiative leads, apply initiative-specific evaluation rules and review progress through dashboards and ranked leaderboards.',
          'This is presented as a working internal prototype rather than a production platform.'
        ]
      },
      {
        id: 'challenge',
        eyebrow: '02 / THE CHALLENGE',
        title: 'Standardise evaluation across different kinds of initiative.',
        paragraphs: [
          'Different initiatives require different project fields and evaluation criteria. A proof-of-concept may be evaluated through readiness and implementation status, while a knowledge-sharing initiative may use completion, participation and feedback.',
          'Applying one fixed scoring model would create inconsistent or misleading comparisons. The application needed configurable, initiative-specific rules alongside a common submission and reporting experience.'
        ],
        bullets: [
          'Standardise project submissions across organisational initiatives.',
          'Support initiative leads and multiple contributors.',
          'Apply configurable scoring rules based on initiative type.',
          'Calculate progress and contribution metrics automatically.',
          'Present dashboards and ranked leaderboards to teams and leaders.'
        ]
      },
      {
        id: 'role',
        eyebrow: '03 / MY CONTRIBUTION',
        title: 'Built across the React frontend and Flask backend.',
        paragraphs: [
          'I worked across the application stack to turn a business tracking requirement into a usable internal tool.'
        ],
        bullets: [
          'Built the React and TypeScript frontend, reusable components and dynamic submission forms.',
          'Developed Python Flask REST APIs and the SQLAlchemy relational data model.',
          'Implemented initiative-specific scoring and project, lead and contributor relationships.',
          'Built score aggregation, dashboard responses and leaderboard data.',
          'Integrated MUI X Charts, form validation and Axios API communication.',
          'Worked with application packaging and enterprise deployment workflows.'
        ]
      },
      {
        id: 'architecture',
        eyebrow: '04 / ARCHITECTURE',
        title: 'A conventional full-stack application with configurable business logic.',
        paragraphs: [
          'The React frontend communicates with a Python Flask REST API backed by a relational database. The backend separates submission management, scoring rules and analytics from presentation concerns.'
        ],
        flow: [
          'Team members and initiative leads',
          'React 18 and TypeScript',
          'Flask REST API',
          'SQLAlchemy',
          'SQLite'
        ],
        subsections: [
          {
            title: 'Frontend application',
            paragraphs: [
              'The React application provides a unified interface for submission, tracking and performance reporting.'
            ],
            bullets: [
              'Uses dynamic project submission forms, initiative selection and project-lead assignment.',
              'Supports multiple contributors, progress charts, lead views and contributor leaderboards.',
              'Uses React Hook Form for forms, Axios for API communication and MUI X Charts for visualisation.'
            ]
          },
          {
            title: 'Backend REST API',
            paragraphs: [
              'Flask and SQLAlchemy handle both data management and the business logic required to generate meaningful metrics.'
            ],
            bullets: [
              'Creates and updates initiatives and project submissions.',
              'Associates initiative leads and contributors with projects.',
              'Applies initiative-specific scoring and generates dashboard and leaderboard responses.',
              'Uses Gunicorn and OpenAPI/Swagger for serving and API documentation.'
            ]
          },
          {
            title: 'Relational data model',
            paragraphs: [
              'The database models initiatives, projects, leads and contributors as related entities rather than isolated submissions.'
            ],
            bullets: [
              'Each project belongs to an initiative and has an assigned lead.',
              'Projects can have multiple contributors, and contributors can participate in multiple projects.',
              'SQLAlchemy relationships maintain referential consistency and support attribution analytics.'
            ]
          }
        ]
      },
      {
        id: 'engineering',
        eyebrow: '05 / ENGINEERING',
        title: 'Configurable scoring, relationships and analytics.',
        subsections: [
          {
            title: 'Dynamic initiative-specific forms and scoring',
            paragraphs: [
              'The application supports different evaluation dimensions for different initiative types.'
            ],
            bullets: [
              'Proof-of-concept initiatives can be evaluated using dimensions such as readiness and implementation status.',
              'Knowledge-sharing initiatives can use completion, participation and feedback.',
              'The backend selects the appropriate scoring model while shared submissions and dashboards remain consistent.'
            ],
            callout: {
              label: 'ENGINEERING SIGNIFICANCE',
              text: 'Configured business rules support multiple workflows without requiring a separate application for each initiative.'
            }
          },
          {
            title: 'Many-to-many contributor modelling',
            paragraphs: [
              'Project participation needed accurate modelling without duplicating contributor records.'
            ],
            bullets: [
              'Reuses contributor records based on email identity.',
              'Creates project-contributor associations and tracks lead ownership.',
              'Maintains contributor attribution across multiple submissions.'
            ]
          },
          {
            title: 'Score aggregation and visual analytics',
            paragraphs: [
              'Individual project evaluations are aggregated into initiative and contributor insights.'
            ],
            bullets: [
              'Calculates summed scores by initiative lead and contributor.',
              'Calculates averaged scores for initiative progress.',
              'Generates a ranked top-five contributor leaderboard.',
              'Keeps business calculations in the backend and presentation in reusable frontend components.'
            ]
          },
          {
            title: 'Dashboard user experience',
            paragraphs: [
              'The interface turns individual submissions into a consolidated view of initiative performance.'
            ],
            bullets: [
              'Includes initiative overviews, project totals and scoring summaries.',
              'Shows progress charts, lead-level views and contributor rankings.',
              'Provides scoring guidance that explains initiative-specific evaluation criteria.'
            ]
          }
        ]
      },
      {
        id: 'impact',
        eyebrow: '06 / PROTOTYPE OUTCOMES',
        title: 'A working foundation for initiative tracking and analytics.',
        paragraphs: [
          'The dashboard demonstrates a complete working flow from project submission through scoring, aggregation and visual reporting. It remains an internal prototype rather than a production deployment.'
        ],
        metrics: [
          {value: 'Internal', label: 'Target use case'},
          {value: 'Prototype', label: 'Deployment status'},
          {value: 'Full-stack', label: 'React and Flask implementation'},
          {value: 'Configurable', label: 'Initiative scoring model'}
        ],
        highlights: [
          'Standardised project submissions and contributor attribution across initiatives.',
          'Separated initiative-specific scoring rules from shared submission and reporting workflows.',
          'Added ranked, aggregated views for leads and contributors.',
          'Demonstrated complete frontend, backend, database and analytics integration.'
        ]
      },
      {
        id: 'technology',
        eyebrow: '07 / TECHNOLOGY',
        title: 'Frontend, backend, database and delivery tooling.',
        stackGroups: [
          {title: 'Frontend engineering', items: ['React 18', 'TypeScript 4.7', 'Material UI 5', 'MUI X Charts', 'React Hook Form', 'Axios']},
          {title: 'Backend engineering', items: ['Python 3.10', 'Flask 3', 'SQLAlchemy 2', 'Gunicorn', 'OpenAPI', 'Swagger']},
          {title: 'Database', items: ['SQLite', 'Relational Modelling']},
          {title: 'Build and deployment', items: ['Webpack 5', 'npm', 'Gradle', 'Jenkins', 'UrbanCode Deploy', 'Cloud Foundry']}
        ]
      }
    ]
  }
};
