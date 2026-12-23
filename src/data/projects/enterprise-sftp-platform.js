import {Cloud} from 'lucide-react';

export default {
  slug: 'platform-reliability',
  number: '03',
  type: 'BACKEND · PLATFORM ENGINEERING',
  title: 'Enterprise SFTP Platform Integration',
  summary:
    'Integrated and deployed a commercial SFTP application on enterprise OpenShift, delivering a production file-transfer service for multiple internal teams.',
  tags: [
    'Red Hat OpenShift',
    'Kubernetes',
    'SFTPGo',
    'F5 BIG-IP',
    'NetApp Trident',
    'CSI',
    'Artifactory'
  ],
  icon: Cloud,
  accent: 'blue',
  year: '2023 — PRESENT',
  status: 'IN PRODUCTION',
  role: 'Backend & Infrastructure Engineering',

  caseStudy: {
    sections: [
      {
        id: 'overview',
        eyebrow: '01 / OVERVIEW',
        title: 'An internally operated file-transfer service.',
        paragraphs: [
          'The Enterprise SFTP Platform Integration project brought SFTPGo, a commercial off-the-shelf file-transfer application, into an enterprise Red Hat OpenShift environment.',
          'The goal was to provide a secure, reusable SFTP capability for multiple internal teams without relying on externally managed file-transfer services. The application is now used as a production service across the organisation.'
        ]
      },
      {
        id: 'challenge',
        eyebrow: '02 / THE CHALLENGE',
        title: 'Make a stateful SFTP application work within enterprise Kubernetes.',
        paragraphs: [
          'The core challenge was not simply deploying a container. The service needed native SSH/SFTP connectivity, durable storage and reliable operations while complying with restrictive container security policies and the constraints of an on-premises OpenShift cluster.'
        ],
        bullets: [
          'Expose native Layer-4 TCP traffic through enterprise load-balancing infrastructure.',
          'Persist application state, SSH host keys and transferred files across container lifecycle events.',
          'Operate within OpenShift security policies without privileged execution or unnecessary exceptions.',
          'Integrate a third-party image with approved enterprise distribution and operational workflows.',
          'Provide a reusable service that can be managed by multiple internal teams.'
        ]
      },
      {
        id: 'role',
        eyebrow: '03 / MY CONTRIBUTION',
        title: 'Infrastructure engineering across the application boundary.',
        paragraphs: [
          'My contribution focused on integrating the SFTP application with enterprise OpenShift infrastructure and resolving the networking, storage, security and deployment requirements for production use.'
        ],
        bullets: [
          'Containerised and deployed SFTPGo on Red Hat OpenShift.',
          'Designed the network exposure strategy for native Layer-4 SSH/SFTP traffic.',
          'Integrated F5 load balancing with Kubernetes worker nodes and services.',
          'Configured persistent storage using Kubernetes PersistentVolumeClaims and NetApp Trident.',
          'Configured workloads for restrictive OpenShift Security Context Constraints and reliable lifecycle management.',
          'Integrated third-party container images into the approved Artifactory publishing workflow.',
          'Evaluated stateful workload and multi-datacenter availability trade-offs.'
        ]
      },
      {
        id: 'architecture',
        eyebrow: '04 / ARCHITECTURE',
        title: 'Enterprise networking, OpenShift workloads and persistent storage.',
        paragraphs: [
          'SFTPGo runs as a stateful containerised application on OpenShift. Enterprise load balancing provides a stable endpoint for native SFTP traffic, while Kubernetes services route connections to the workload and persistent volumes keep application data independent of individual pods.'
        ],
        flow: [
          'SFTP clients',
          'F5 virtual IP',
          'OpenShift worker nodes',
          'NodePort and OVN-Kubernetes',
          'ClusterIP service',
          'SFTPGo workload'
        ],
        subsections: [
          {
            title: 'Containerised SFTP application',
            paragraphs: [
              'The platform uses SFTPGo rather than building and maintaining a file-transfer server from scratch.'
            ],
            bullets: [
              'Provides SSH-2 connectivity and SFTP-3 file transfer, with AES-256 CTR encryption support.',
              'Includes web administration, web-based file management and REST API v2 capabilities.'
            ]
          },
          {
            title: 'Kubernetes networking and external connectivity',
            paragraphs: [
              'Native SSH/SFTP traffic uses TCP and cannot be exposed through an HTTP/HTTPS OpenShift Route. The on-premises cluster also does not automatically provision a cloud load balancer, so connectivity uses enterprise F5 infrastructure and Kubernetes networking.'
            ],
            bullets: [
              'An F5 virtual IP provides a stable endpoint and forwards TCP traffic to the OpenShift worker-node pool.',
              'NodePort exposes the service on worker nodes; OVN-Kubernetes forwards traffic to the application through internal service discovery.',
              'Web administration and API traffic use HTTPS-based exposure separately from the native SFTP endpoint.'
            ]
          },
          {
            title: 'Persistent storage integration',
            paragraphs: [
              'Kubernetes persistent storage is integrated with enterprise NAS through NetApp Trident and CSI dynamic provisioning.'
            ],
            bullets: [
              'Uses StorageClasses and PersistentVolumeClaims to provision storage.',
              'Persists application metadata, SSH host keys and transferred user files outside the ephemeral container filesystem.',
              'Uses volume mounts and subPath configuration to attach the required data paths.'
            ]
          },
          {
            title: 'Enterprise container image supply chain',
            paragraphs: [
              'The third-party application image is made available to OpenShift through an approved internal publishing workflow.'
            ],
            bullets: [
              'Publishes certified third-party images to the internal Artifactory registry.',
              'Handles multi-architecture images and image metadata/digests using crane.'
            ]
          }
        ]
      },
      {
        id: 'engineering',
        eyebrow: '05 / ENGINEERING',
        title: 'Security, stateful workloads and operational reliability.',
        subsections: [
          {
            title: 'OpenShift container security',
            paragraphs: [
              'The workload is configured for the restrictive restricted-v2 Security Context Constraint instead of depending on elevated privileges or an anyuid exception.'
            ],
            bullets: [
              'Runs as a non-root user with an assigned runtime UID.',
              'Disables privilege escalation and drops unnecessary Linux capabilities.',
              'Avoids privileged container execution and configures compatible filesystem and persistent-volume access.'
            ]
          },
          {
            title: 'Storage and stateful workload lifecycle',
            paragraphs: [
              'The deployment accounts for the fact that application state and user files must remain available when pods restart, are rescheduled or are recreated.'
            ],
            bullets: [
              'Works with PersistentVolumes, PersistentVolumeClaims, StorageClasses, CSI provisioning and storage access modes.',
              'Uses the Recreate deployment strategy for the selected single-instance storage arrangement to avoid overlapping application instances.',
              'Configures readiness probes, CPU and memory requests/limits, scheduling and namespace isolation.'
            ]
          },
          {
            title: 'Security and operational controls',
            bullets: [
              'Uses SSH-based secure file transfer and HTTPS-based web administration/API access.',
              'Relies on controlled network endpoints and health-checked load-balancer routing.',
              'Uses persistent application state and controlled deployment recreation to support operational continuity.'
            ]
          },
          {
            title: 'Availability design considerations',
            paragraphs: [
              'Multi-datacenter availability was evaluated as an architectural consideration; active-active or multi-datacenter failover is not presented here as a deployed capability.'
            ],
            bullets: [
              'Considered SSH host-key and application-state consistency, shared versus independently provisioned storage, and ReadWriteOnce versus ReadWriteMany semantics.',
              'Evaluated external database options, active/passive availability, Global Server Load Balancing and DNS-based failover.'
            ]
          }
        ]
      },
      {
        id: 'impact',
        eyebrow: '06 / PRODUCTION IMPACT',
        title: 'A proof of concept that became an organisation-wide service.',
        paragraphs: [
          'Although the work began as a proof of concept, the resulting solution is now a production service used by multiple internal teams. It provides an internally managed alternative for file-transfer requirements and reusable patterns for operating stateful applications on OpenShift.'
        ],
        metrics: [
          {value: 'Production', label: 'Operational deployment'},
          {value: 'Multi-team', label: 'Internal service adoption'},
          {value: 'Layer 4', label: 'Native SFTP connectivity'},
          {value: 'Persistent', label: 'Application and file storage'}
        ],
        bullets: [
          'Integrated a commercial SFTP application into enterprise OpenShift infrastructure.',
          'Enabled persistent file storage through enterprise NAS and Kubernetes CSI integration.',
          'Solved native TCP exposure for SFTP in an on-premises Kubernetes environment.',
          'Operated under restrictive container security policies and reduced reliance on external vendor-managed file-transfer services.'
        ],
        highlightsTitle: 'Beyond application development',
        highlights: [
          'Container orchestration: workload lifecycle, deployment strategies, probes, scheduling and resource management.',
          'Enterprise networking: TCP exposure, service discovery, load balancing and on-premises Kubernetes routing.',
          'Stateful infrastructure: persistent volumes, CSI drivers, storage provisioning and availability trade-offs.',
          'Platform security: Linux capabilities, non-root containers and OpenShift security policies.',
          'Enterprise integration: commercial software, storage platforms, load balancers and internal container registries.'
        ]
      },
      {
        id: 'technology',
        eyebrow: '07 / TECHNOLOGY',
        title: 'Infrastructure and application technologies.',
        stackGroups: [
          {title: 'Container orchestration', items: ['Red Hat OpenShift', 'Kubernetes', 'OVN-Kubernetes', 'OpenShift CLI']},
          {title: 'Application', items: ['SFTPGo 2.8', 'SSH-2', 'SFTP-3', 'REST API v2']},
          {title: 'Networking and load balancing', items: ['F5 BIG-IP', 'Virtual IP', 'NodePort', 'ClusterIP', 'OpenShift Routes', 'GSLB']},
          {title: 'Storage', items: ['NetApp ONTAP', 'NetApp Trident', 'CSI', 'PersistentVolumes', 'PersistentVolumeClaims']},
          {title: 'Container supply chain', items: ['Artifactory', 'Docker', 'crane', 'Multi-architecture images']},
          {title: 'Testing and operations', items: ['OpenSSH', 'WinSCP', 'cURL', 'Python Requests', 'OpenShift CLI']}
        ]
      }
    ]
  }
};
