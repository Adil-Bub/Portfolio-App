import {Bot} from 'lucide-react';

export default {
  slug: 'microservices-ecosystem',
  number: '02',
  type: 'ENTERPRISE AGENTIC AI',
  title: 'Agentic AI Customer Servicing Platform',
  summary:
    'Primary frontend and ingestion-pipeline contributor to a production agentic AI platform combining grounded knowledge retrieval, specialised agents and secure enterprise workflows.',
  tags: [
    'React',
    'TypeScript',
    'Python',
    'Agentic AI',
    'RAG',
    'LangGraph',
    'MCP',
    'MongoDB',
    'OpenTelemetry'
  ],
  icon: Bot,
  accent: 'mint',
  year: '2026',
  status: 'IN PRODUCTION',
  role: 'Primary Frontend & Ingestion Developer',

  caseStudy: {
    sections: [
      {
        id: 'overview',
        eyebrow: '01 / OVERVIEW',
        title: 'A practical AI platform for customer servicing.',
        paragraphs: [
          'The Agentic AI Customer Servicing Platform helps internal servicing agents work through complex requests using a conversational interface backed by enterprise knowledge retrieval, specialised AI agents and secure system integrations.',
          'Rather than acting as a chatbot alone, the platform can retrieve procedures, coordinate multi-step workflows and interact with business systems. Sensitive or state-changing operations can pause for human approval before continuing.'
        ]
      },
      {
        id: 'challenge',
        eyebrow: '02 / THE CHALLENGE',
        title: 'Bring AI into real servicing workflows with enterprise controls.',
        paragraphs: [
          'A single servicing request can involve locating a procedure, retrieving customer or account information, finding supporting documents and completing dependent operational steps across multiple systems. The aim was to reduce that manual effort without weakening security, correctness or operational oversight.'
        ],
        bullets: [
          'Understand natural-language requests and route them to the right workflow.',
          'Retrieve relevant enterprise knowledge and ground responses in supporting sources.',
          'Coordinate specialised agents and multi-step actions across independent systems.',
          'Preserve user permissions, human approval and observability throughout execution.'
        ]
      },
      {
        id: 'role',
        eyebrow: '03 / MY ROLE',
        title: 'Primary contributor across the frontend and ingestion pipeline.',
        paragraphs: [
          'I partnered with a Senior Software Developer on architecture, integration and delivery, owning the majority of the frontend development and ingestion-pipeline implementation.'
        ],
        bullets: [
          'Built the custom React and TypeScript application, including conversational interfaces, chat state and approval workflows.',
          'Contributed to the migration from a low-code conversational interface to a custom React application.',
          'Developed the ingestion pipeline that retrieves and prepares enterprise knowledge for AI-powered retrieval.',
          'Integrated the frontend with AI agents, retrieval services and backend orchestration components.',
          'Implemented conversation-scoped state, workflow routing and citation-first response presentation.',
          'Contributed to MCP-based integrations and enterprise security requirements.'
        ]
      },
      {
        id: 'architecture',
        eyebrow: '04 / ARCHITECTURE',
        title: 'A conversational interface connected to specialised agents and business systems.',
        paragraphs: [
          'The application communicates with an orchestration layer that routes requests to specialised agents. An MCP integration layer exposes controlled, typed tools for downstream enterprise capabilities.'
        ],
        flow: [
          'Servicing request',
          'Custom React application',
          'AI orchestration layer',
          'MCP integration layer',
          'Enterprise business systems'
        ],
        agentNetwork: {
          request: 'Natural-language servicing request',
          orchestrator: {
            title: 'AI orchestration layer',
            description: 'Intent routing · Agent selection · Workflow coordination'
          },
          agents: [
            {title: 'Knowledge agent', description: 'RAG and policy retrieval'},
            {title: 'Account agent', description: 'Customer and account servicing'},
            {title: 'Workflow agents', description: 'Multi-step operational tasks'},
            {title: 'Document retrieval', description: 'Enterprise document access'}
          ],
          integration: {
            title: 'Model Context Protocol (MCP)',
            description: 'Typed tools · Authenticated requests · System integrations'
          },
          systems: ['Account servicing', 'Document management', 'Case management']
        },
        subsections: [
          {
            title: 'Agentic orchestration',
            paragraphs: [
              'Specialised agents collaborate on requests that need more than one capability. Persistent workflow state lets an operation pause for approval and later resume in the same conversation context.'
            ],
            bullets: [
              'Routes incoming requests to appropriate agents and coordinates domain-specific specialists.',
              'Manages multi-step execution, workflow state, checkpointing and resumption.',
              'Introduces human approval checkpoints for state-changing operations.'
            ]
          },
          {
            title: 'Retrieval-Augmented Generation (RAG)',
            paragraphs: [
              'The retrieval workflow grounds responses in enterprise servicing documentation rather than relying only on a model’s pre-trained knowledge.'
            ],
            bullets: [
              'Retrieves relevant procedures and supporting policy information, detecting ambiguity in the request.',
              'Generates summaries from retrieved documentation and presents supporting citations.',
              'Suggests reformulations or requests clarification when a query is ambiguous, and can retrieve full procedure content from enterprise policy services.'
            ]
          },
          {
            title: 'MCP and enterprise integration',
            paragraphs: [
              'MCP separates agent reasoning from the implementation of individual enterprise systems. Agents discover and invoke explicitly defined tools rather than receiving unrestricted system access.'
            ],
            bullets: [
              'Exposes capabilities for account information, enterprise documents, servicing cases and related workflows.',
              'Supports typed operations, authentication, request correlation and communication with downstream services.'
            ]
          }
        ]
      },
      {
        id: 'engineering',
        eyebrow: '05 / ENGINEERING',
        title: 'Reliable workflows, secure integrations and an observable user experience.',
        subsections: [
          {
            title: 'Multi-agent execution and human approval',
            paragraphs: [
              'A workflow may combine document retrieval, case creation, metadata updates and conditional progression. These steps must run in order and remain recoverable when approval is needed.'
            ],
            bullets: [
              'Persists execution state in MongoDB and uses graph-based workflow orchestration.',
              'Pauses and resumes operations from the same execution context after approval or rejection.',
              'Maintains conversation continuity across multi-step agent interactions.'
            ]
          },
          {
            title: 'Secure MCP-based integrations',
            paragraphs: ['AI-driven operations remain subject to enterprise authentication and access-control requirements.'],
            bullets: [
              'Supports OAuth 2.0 client-credentials authentication and mutual TLS where required.',
              'Propagates per-request user entitlements and uses typed tool interfaces with structured responses.',
              'Uses request correlation, masked request/response logging, rate limiting, circuit breakers and retry policies.'
            ]
          },
          {
            title: 'Custom conversational frontend',
            paragraphs: [
              'The migration from a low-code interface to a custom React application provided greater control over the experience and allowed the UI to represent the capabilities and state of the underlying workflows.'
            ],
            bullets: [
              'Presents citations before generated summaries and includes approval cards for sensitive operations.',
              'Manages conversation-scoped chat and approval state across policy lookup, account servicing and complaints.',
              'Provides a unified interface for multiple servicing capabilities.'
            ]
          },
          {
            title: 'AI observability and reliability',
            paragraphs: [
              'A single interaction can involve retrieval, multiple model calls, agent handoffs and external tool invocations. Instrumentation and correlation help make these execution paths visible for production troubleshooting.'
            ],
            bullets: [
              'Uses OpenTelemetry instrumentation and OpenInference-compatible LLM tracing.',
              'Correlates requests and tool calls and applies rate limits, retries and circuit breakers around dependent integrations.',
              'Enforces authentication and user entitlements throughout the workflow.'
            ]
          }
        ]
      },
      {
        id: 'impact',
        eyebrow: '06 / PRODUCTION IMPACT',
        title: 'Faster servicing and strong adoption in the initial pilot.',
        paragraphs: [
          'The production pilot demonstrated reduced average service time and adoption of the automated servicing flows. The platform is designed for internal human servicing agents; improvements to dealer and customer interactions come through more efficient servicing and resolution workflows.'
        ],
        metrics: [
          {value: '128 sec', label: 'Previous average service time'},
          {value: '12 sec', label: 'New average service time'},
          {value: '90.6%', label: 'Calculated reduction in service time'},
          {value: '93%', label: 'Automated-flow usage in initial pilot'}
        ],
        callout: {
          label: 'METRIC NOTE',
          text: '128 seconds to 12 seconds is a 90.6% reduction. The 94% figure is not used because the supplied brief notes it may refer to a separate dataset.'
        },
        bullets: [
          'Delivered a production-running agentic AI customer servicing platform.',
          'Built a custom conversational frontend and contributed to enterprise knowledge ingestion and retrieval.',
          'Integrated specialised agents with business systems through controlled MCP tools.',
          'Implemented human approval and persistent workflow execution for multi-step operations.'
        ],
        highlights: [
          'Combines conversational understanding with citation-backed enterprise knowledge retrieval.',
          'Coordinates specialised agents and multi-step workflows instead of stopping at generated responses.',
          'Connects AI capabilities to controlled enterprise operations through typed MCP tools.',
          'Keeps people in control of sensitive workflows with approval checkpoints and persistent execution state.'
        ]
      },
      {
        id: 'technology',
        eyebrow: '07 / TECHNOLOGY',
        title: 'Frontend, AI orchestration and enterprise integration.',
        stackGroups: [
          {title: 'AI and agentic development', items: ['LLM Integration', 'Agentic AI', 'RAG', 'LangGraph', 'DeepAgents', 'MCP']},
          {title: 'Backend and integration', items: ['Python', 'Starlette', 'Uvicorn', 'Async HTTPX', 'OAuth 2.0', 'mTLS']},
          {title: 'Frontend development', items: ['React 18', 'TypeScript 5', 'Recoil', 'Material UI 5', 'Emotion', 'Webpack 5']},
          {title: 'Data and persistence', items: ['MongoDB']},
          {title: 'Observability and testing', items: ['OpenTelemetry', 'OpenInference', 'Jest', 'React Testing Library']}
        ]
      }
    ]
  }
};
