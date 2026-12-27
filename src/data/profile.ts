export const profile = {
  name: 'Mohamed Essam',
  role: 'IT Infrastructure & Systems Engineer',

  tagline: 'IT Support Infrastructure | Network & Systems Operations | Cloud & ERP Admin',

  description:
    '5+ years of experience in IT Support, Windows Server, Microsoft 365, Azure (AZ-104), Cisco (CCNA), Networking, and Odoo ERP/POS Administration.',

  location: 'Al-Khobar, Saudi Arabia',
  email: 'muhaammed.essaam@gmail.com',
  phone: '+966 535 180185',

  cvUrl: '/Mohamed_Essam_Abdulrahman_IT_CV.pdf',
  roles: [
    'Windows Server Administrator',
    'Cloud Environment Architect',
    'Network Operations',
    'Firewall Security',
    'ERP/POS Admin',
    'Virtualization (VMware & Hyper-V)',
    'Multi-Branch IT Support',
    'SQL Server Administration',
    'Backup & Disaster Recovery',
  ],
  social: {
    linkedin: 'https://www.linkedin.com/in/mohammed-essaam/',
    github: 'https://github.com/MohamedEssam-IT',
    email: 'mailto:muhaammed.essaam@gmail.com',
  },
  stats: [
    { label: 'Years in IT Infrastructure', value: 5, suffix: '+' },
    { label: 'Branches & Sites Supported', value: 5, suffix: '+' },
    { label: 'Servers & VMs Managed', value: 150, suffix: '+' },
    { label: 'Support Tickets Resolved', value: 5000, suffix: '+' },
  ],
};

export const about = {
  paragraphs: [
    'I am an IT Infrastructure & Systems Engineer with 5+ years of hands-on experience designing, deploying, and maintaining enterprise-grade infrastructure across Microsoft Azure and on-premises Windows Server environments. My work centers on building systems that are secure by default, highly available, and simple to operate — from Active Directory forests and Group Policy to multi-branch ERP/POS and cloud operations.',
    'I specialize in identity, networking, and virtualization: standing up hybrid topologies with Microsoft Entra ID, running virtualization fabrics on VMware and Hyper-V, and securing multi-branch connectivity with MikroTik, Sophos, and FortiGate. I also administer Odoo ERP/POS environments and Salla e-commerce operations across multiple retail branches.',
    'Beyond day-to-day operations, I care about resilience, backup/disaster-recovery strategies, and continuous growth. I hold earned certifications in Microsoft Azure Administrator Associate (AZ-104) and Cisco CCNA, and I am currently pursuing Azure Solutions Architect Expert (AZ-305) and Cisco CCNP (Exam Scheduled).',
  ],
  highlights: [
    'Multi-branch IT & network operations',
    'Odoo ERP/POS & Salla e-commerce admin',
    'Virtualization on VMware & Hyper-V',
    'Azure (AZ-104) & Cisco (CCNA) certified',
    'MikroTik, Sophos & FortiGate security',
    'Backup, DR & business continuity',
  ],
};

export type Experience = {
  company: string;
  role: string;
  location: string;
  dates: string;
  summary: string;
  achievements: string[];
  stack: string[];
};

export const experiences: Experience[] = [
  {
    company: 'Almaameer Company for Bakery & Pastry',
    role: 'IT Supervisor & ERP System Admin',
    location: 'Al-Khobar, Saudi Arabia',
    dates: 'Feb 2025 — Present',
    summary:
      'Oversee central headquarters and 5 retail branches, managing Odoo ERP/POS, Salla e-commerce, Windows Server, Active Directory, VMware, SQL Server, and multi-branch network security.',
    achievements: [
      'Monitor and maintain IT infrastructure, network connectivity, servers, and business-critical systems across 5 branches and central headquarters.',
      'Administer Odoo ERP and Odoo POS environments across all 5 branches, configuring employee access levels and permissions to ensure service availability and minimize downtime.',
      'Manage technical and operational workflows for the company’s Salla e-commerce store (almaameerbakery.com), supporting product catalog updates and operational coordination.',
      'Configure and support LAN/WAN environments, VLANs, VPN, MikroTik routers, and Sophos firewall infrastructure connecting all 5 branches.',
      'Administer Windows Server, Active Directory, VMware virtualization, Microsoft 365, Entra ID, and troubleshoot SQL Server database issues.',
    ],
    stack: ['Windows Server', 'Active Directory', 'VMware', 'Odoo ERP & POS', 'Salla', 'MikroTik', 'Sophos', 'SQL Server'],
  },
  {
    company: 'National Bank of Egypt (NBE)',
    role: 'IT Operations Technician',
    location: 'Silicon Waha, New Assiut, Egypt',
    dates: 'Jan 2024 — Jan 2025',
    summary:
      'Supported banking IT operations through PRTG infrastructure monitoring, guided Splunk log checks, and day-to-day employee support on Oracle Siebel CRM.',
    achievements: [
      'Monitored server, network, and service availability using PRTG, tracking system alerts and escalating operational incidents promptly to minimize downtime.',
      'Executed predefined Splunk search queries and commands under the direction of the IT Manager to inspect system logs, review outputs, and report anomalies.',
      'Supported bank employees with day-to-day user issues on Oracle Siebel CRM, resolving routine incidents and coordinating escalation for complex cases.',
      'Maintained incident logs, operational checklists, and shift handover updates in accordance with banking IT procedures and data security policies.',
    ],
    stack: ['PRTG', 'Splunk (Log Checks)', 'Oracle Siebel CRM', 'Incident Logging', 'Shift Handover'],
  },
  {
    company: 'Orange Main Upper Site',
    role: 'Technical Network & Devices',
    location: 'Asyut, Egypt',
    dates: 'Dec 2022 — Dec 2023',
    summary:
      'Installed, configured, and supported network devices and endpoints, assisting with LAN/WAN connectivity and remote support operations.',
    achievements: [
      'Installed, configured, and supported network devices (routers, switches) and endpoints.',
      'Assisted in troubleshooting LAN/WAN connectivity and VPN issues.',
      'Provided remote support using RDP and AnyDesk, resolving complex technical issues.',
      'Maintained inventory of IT assets and ensured compliance with company IT policies.',
    ],
    stack: ['Routers', 'Switches', 'LAN/WAN', 'VPN', 'RDP', 'AnyDesk'],
  },
  {
    company: 'All In One for IT Solutions',
    role: 'Technical Network (Part-time)',
    location: 'Hurghada, Egypt',
    dates: '2019 — 2021',
    summary:
      'Provided network setup and troubleshooting support during study, including fiber optic infrastructure and wireless links.',
    achievements: [
      'Provided network setup and troubleshooting support during study period.',
      'Assisted in system configuration, router and switch management, and endpoint support.',
      'Installed, spliced, and tested fiber optic cables using Fluke testing equipment, maintaining fiber links through Core Switches and Media Converters.',
      'Assisted in troubleshooting fiber infrastructure and wireless links using Ubiquiti NanoStation devices.',
    ],
    stack: ['Fiber Optic', 'Fluke Testing', 'Core Switches', 'Media Converters', 'Ubiquiti NanoStation', 'Routers', 'Switches'],
  },
];
