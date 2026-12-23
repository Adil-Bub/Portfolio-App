
import {Workflow} from 'lucide-react';

export default {
  slug: 'daily-ledger-platform',
  number: '01',
  type: 'MISSION-CRITICAL DISTRIBUTED SYSTEMS',
  title: 'Daily Ledger Processing Platform',

  summary:
    'Primary engineering contributor to the design and delivery of a mission-critical financial data processing platform handling millions of loan accounts and transactions. Optimised processing time from over 6 hours to 32 minutes while engineering for data integrity, resilience and operational reliability.',

  tags: [
    'C# / .NET 10',
    'Apache Kafka',
    'MongoDB',
    'ActiveMQ',
    'Microservices',
    'Kubernetes',
    'SFTP'
  ],

  icon: Workflow,
  accent: 'lavender',
  year: '2025 — 2026',
  status: 'IN PRODUCTION',

  role: 'Primary Developer & Engineering Contributor',

  impact: {
    dailyInput: '2 GB+',
    dailyOutput: '25 GB+',
    processingScale: 'Millions',
    originalRuntime: '6+ Hours',
    optimisedRuntime: '32 Minutes',
    performanceImprovement: '11.25x+'
  },

  caseStudy: {
    sections: [
      {
        id: 'overview',
        eyebrow: '01 / OVERVIEW',
        title: 'A mission-critical daily accounting platform.',
        paragraphs: [
          'The Daily Ledger Processing Platform supports a bank’s daily accounting operations. It processes high-volume loan servicing data, validates financial records, performs reconciliation and generates structured accounting files for a downstream General Ledger system.',
          'The platform handles millions of loan accounts and related transactions, processing approximately 2 GB of input and generating around 25 GB of output each day. Because downstream operations depend on complete and accurate delivery, data integrity, recoverability and predictable performance are essential.'
        ]
      },
      {
        id: 'challenge',
        eyebrow: '02 / THE CHALLENGE',
        title: 'Reduce the processing window without compromising correctness.',
        paragraphs: [
          'The initial implementation took more than six hours to complete a daily run. The platform needed to fit within the operational window while coordinating independent infrastructure and preventing incomplete, duplicate or inconsistent data from reaching the ledger.'
        ],
        bullets: [
          'Process millions of loan accounts and financial transactions each day.',
          'Validate and reconcile records before downstream delivery.',
          'Recover safely from partial failures across independently operating services.',
          'Maintain predictable performance without compromising financial data integrity.'
        ]
      },
      {
        id: 'role',
        eyebrow: '03 / MY ROLE',
        title: 'Primary development contributor and technical partner.',
        paragraphs: [
          'I partnered with a Lead Software Engineer to design, develop and deliver the platform, owning the majority of the development effort and contributing substantially to its architecture and technical design.'
        ],
        bullets: [
          'Designed and implemented workflows spanning ingestion, message processing, persistence, transformation, reconciliation and file delivery.',
          'Built backend processing components using C# and .NET and integrated messaging, event-streaming, database and secure file-transfer systems.',
          'Drove performance optimisation across the processing pipeline.',
          'Engineered validation, sequence tracking, fault tolerance and recovery mechanisms.',
          'Supported production readiness, deployment and operational reliability.'
        ]
      },
      {
        id: 'architecture',
        eyebrow: '04 / ARCHITECTURE',
        title: 'A distributed pipeline from source data to ledger files.',
        paragraphs: [
          'The architecture separates message-driven ingestion from downstream transformation and delivery. Data chunks are persisted before lightweight processing metadata is published, allowing the file processor to retrieve and transform the stored data.'
        ],
        flow: [
          'Loan servicing data',
          'Message ingestion',
          'Consumer processing service',
          'MongoDB data chunks',
          'Kafka processing events',
          'Ledger file processor',
          'Secure SFTP delivery',
          'General Ledger'
        ],
        subsections: [
          {
            title: 'Data ingestion and consumer service',
            paragraphs: ['The consumer receives incoming financial data and prepares it for downstream processing.'],
            bullets: [
              'Consumes messages from queue-based messaging infrastructure and processes multiple financial data categories.',
              'Validates grouping and sequence metadata, then compresses and persists data chunks in MongoDB.',
              'Publishes lightweight processing metadata events to Kafka.'
            ]
          },
          {
            title: 'Ledger file processor',
            paragraphs: ['The processor turns persisted source data into reconciled accounting output.'],
            bullets: [
              'Consumes Kafka events and retrieves the corresponding data chunks from MongoDB.',
              'Transforms source records into fixed-width accounting files, separating transaction and balance data.',
              'Reconciles financial totals and control records, delivers files over SFTP and archives processed output.'
            ]
          }
        ]
      },
      {
        id: 'engineering',
        eyebrow: '05 / ENGINEERING',
        title: 'Performance, integrity and resilience across service boundaries.',
        subsections: [
          {
            title: 'Performance optimisation',
            paragraphs: [
              'I investigated the end-to-end workflow, identified bottlenecks and optimised execution across the pipeline. Processing time fell from more than six hours to approximately 32 minutes.'
            ],
            metrics: [
              {value: '6+ hrs', label: 'Before optimisation'},
              {value: '32 min', label: 'After optimisation'},
              {value: '11.25×+', label: 'Faster processing'}
            ],
            callout: {
              label: 'PERFORMANCE RESULT',
              text: 'At least 91.1% less execution time compared with a six-hour baseline.'
            }
          },
          {
            title: 'Financial data integrity and reconciliation',
            paragraphs: ['The system accounts for expected records and verifies output against source control data.'],
            bullets: [
              'Tracks group identifiers, sequence numbers and completion markers to distinguish complete datasets from partial arrivals.',
              'Validates transaction counts and debit/credit totals against control records.',
              'Aggregates balance and statistical records using composite identifiers.',
              'Can reconstruct missing transaction output from persisted source chunks and detects duplicates at the application level.'
            ]
          },
          {
            title: 'Distributed consistency and recovery',
            paragraphs: [
              'Message queues, Kafka, MongoDB, persistent storage and SFTP do not share a single distributed transaction. The platform therefore tracks processing state and uses recovery mechanisms across those boundaries.'
            ],
            bullets: [
              'Uses compensating logic for failed message publication and unique message identifiers for duplicate detection.',
              'Applies controlled retries, reconnection strategies, exponential backoff, circuit breakers and timeouts for transient failures.',
              'Tracks persistent processing state, monitors for missing expected files and uses health and readiness probes for critical dependencies.'
            ]
          }
        ]
      },
      {
        id: 'impact',
        eyebrow: '06 / PRODUCTION IMPACT',
        title: 'Production delivery for a business-critical daily process.',
        paragraphs: [
          'Delivered in mid-2026 after development beginning in 2025, the platform is running in production and supports a business-critical accounting process.'
        ],
        metrics: [
          {value: '2 GB+', label: 'Daily input'},
          {value: '25 GB+', label: 'Daily output'},
          {value: 'Millions', label: 'Loan accounts and transactions'}
        ],
        bullets: [
          'Reduced processing duration from more than six hours to approximately 32 minutes.',
          'Delivered a production-grade platform with reconciliation and recovery across distributed components.',
          'Established resilience mechanisms for messaging, database and external file-transfer failures.'
        ],
        highlights: [
          'Primary development contributor to a mission-critical financial processing platform.',
          'Major contributor to architecture, system design and end-to-end implementation.',
          'Achieved an 11.25×+ processing speed improvement through performance optimisation.',
          'Engineered distributed workflows and recovery mechanisms for millions of financial records.'
        ]
      },
      {
        id: 'technology',
        eyebrow: '07 / TECHNOLOGY',
        title: 'Tools used to build and operate the platform.',
        stackGroups: [
          {title: 'Backend development', items: ['C#', '.NET 10', 'ASP.NET Core', 'Background Services']},
          {title: 'Messaging and event streaming', items: ['Apache Kafka', 'ActiveMQ']},
          {title: 'Data persistence', items: ['MongoDB', 'Persistent Volumes']},
          {title: 'Resilience and integration', items: ['Polly', 'SSH.NET', 'SFTP', 'Swagger']},
          {title: 'Infrastructure and delivery', items: ['Kubernetes', 'GitHub Actions', 'Containerised Deployment']}
        ]
      }
    ]
  }
};
