import type { IconType } from 'react-icons';
import { FaMicrosoft, FaCloud, FaNetworkWired } from 'react-icons/fa';
import { SiCisco } from 'react-icons/si';
import { TbDeviceDesktop } from 'react-icons/tb';

export type Certification = {
  code: string;
  title: string;
  issuer: string;
  icon: IconType;
  status: 'Earned' | 'In Progress';
  year?: string;
  blurb: string;
};

export const certifications: Certification[] = [
  // Row 1 & 2: Earned (6 cards — all green)
  {
    code: 'AZ-104',
    title: 'Microsoft Azure Administrator Associate',
    issuer: 'Microsoft',
    icon: FaMicrosoft,
    status: 'Earned',
    year: '2026',
    blurb: 'Managing, governing, securing, and monitoring identity, storage, compute, and virtual networking in Azure.',
  },
  {
    code: 'CCNA',
    title: 'Cisco Certified Network Associate',
    issuer: 'Cisco',
    icon: SiCisco,
    status: 'Earned',
    year: '2026',
    blurb: 'Fundamentals of networking: IP connectivity, services, security, automation, and programmability.',
  },
  {
    code: 'WSA-2025',
    title: 'Windows Server Administration Course',
    issuer: 'Udemy',
    icon: TbDeviceDesktop,
    status: 'Earned',
    year: '2025',
    blurb: 'Administering Windows Server environments: deployment, Active Directory, storage, virtualization, and maintenance.',
  },
  {
    code: 'AZ-900',
    title: 'Microsoft Azure Fundamentals',
    issuer: 'Udemy',
    icon: FaCloud,
    status: 'Earned',
    year: '2025',
    blurb: 'Foundational knowledge of cloud concepts, Azure services, security, privacy, pricing, and support.',
  },
  {
    code: 'MS-102',
    title: 'Microsoft 365 Administrator',
    issuer: 'Udemy',
    icon: FaMicrosoft,
    status: 'Earned',
    blurb: 'Designing and managing Microsoft 365 services, identity, compliance, and tenant-level operations.',
  },
  {
    code: 'MD-102',
    title: 'Microsoft Endpoint Administrator',
    issuer: 'Udemy',
    icon: TbDeviceDesktop,
    status: 'Earned',
    blurb: 'Deploying, configuring, protecting, and managing devices and client applications with Intune.',
  },

  // Row 3: In Progress (3 cards — all amber)
  {
    code: 'AZ-305',
    title: 'Designing Microsoft Azure Infrastructure Solutions',
    issuer: 'Microsoft',
    icon: FaCloud,
    status: 'In Progress',
    blurb: 'Designing cloud and hybrid solutions across compute, network, storage, monitoring, and identity governance.',
  },
  {
    code: 'CCNP',
    title: 'Cisco Certified Network Professional',
    issuer: 'Cisco (Exam Scheduled)',
    icon: SiCisco,
    status: 'In Progress',
    blurb: 'Advanced enterprise networking, routing and switching, network security, automation, and infrastructure design.',
  },
  {
    code: 'AZ-700',
    title: 'Designing and Implementing Azure Networking Solutions',
    issuer: 'Microsoft',
    icon: FaNetworkWired,
    status: 'In Progress',
    blurb: 'Planning, implementing, and securing hybrid networking, VNets, VPNs, routing, and Azure Firewall.',
  },
];
