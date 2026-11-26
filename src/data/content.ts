// ---------------------------------------------------------------------------
// All site content lives here. Everything is fictional placeholder data —
// swap in real details before publishing.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Kevin Onyango Wanga",
  role: "Network & Security Engineer",
  tagline:
    "I design, harden, and defend the networks other people depend on.",
  email: "kevinonyangowanga@gmail.com",
  phone: "+254 797 369 609",
  phoneIntl: "254797369609",
  location: "Nairobi, Kenya",
  availability: "Remote · EAT time zone · open to on-site engagements",
  socials: {
    linkedin: "https://www.linkedin.com/in/kennettechnologieslabs/",
    github: "https://github.com/Kennettechnologies",
    tryhackme: "https://tryhackme.com/p/scriptsorecerer",
    hackthebox:
      "https://profile.hackthebox.com/profile/01a1b7a8-bdab-70dc-b35b-484e20dae3d0",
  },
};

export const stats = [
  { value: "4", label: "Years in infrastructure & security" },
  { value: "10+", label: "Networks designed or hardened" },
  { value: "3", label: "Active certifications" },
  { value: "11+", label: "Incidents resolved" },
];

export const trustMarks = [
  "Northwind Systems",
  "Helvetia Cloud",
  "Cert: (ISC)²",
  "Cert: Cisco",
  "Cert: CompTIA",
];

export interface SkillGroup {
  category: string;
  tools: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Network engineering",
    tools: [
      "Routing & switching",
      "Firewalls",
      "VPN (IPsec / WireGuard / AnyConnect)",
      "SD-WAN",
      "Cisco",
      "Juniper",
      "Fortinet",
      "TCP/IP",
      "BGP",
      "OSPF",
    ],
  },
  {
    category: "Security operations",
    tools: [
      "SIEM (Splunk, Sentinel)",
      "Threat detection",
      "Incident response",
      "SOC workflows",
      "Log analysis",
      "Detection engineering",
    ],
  },
  {
    category: "Offensive security",
    tools: [
      "Vulnerability assessment",
      "Penetration testing",
      "Nmap",
      "Burp Suite",
      "Metasploit",
      "Wireshark",
      "OSCP methodology",
    ],
  },
  {
    category: "Cloud & infrastructure security",
    tools: [
      "AWS security",
      "Azure security",
      "IAM",
      "Network segmentation",
      "VPC design",
      "CloudTrail / GuardDuty",
    ],
  },
  {
    category: "Governance & compliance",
    tools: [
      "ISO 27001",
      "NIST CSF",
      "PCI-DSS",
      "GDPR",
      "Risk assessments",
      "Policy writing",
    ],
  },
  {
    category: "Automation & scripting",
    tools: ["Python", "Bash", "PowerShell", "Ansible", "Security tooling"],
  },
];

export interface TimelineEntry {
  period: string;
  title: string;
  place: string;
  detail: string;
}

export const careerTimeline: TimelineEntry[] = [
  {
    period: "2015",
    title: "First role — network operations",
    place: "Regional ISP",
    detail:
      "Started in NOC support, moved to core routing within two years. Learned that most outages are configuration problems wearing a hardware costume.",
  },
  {
    period: "2018",
    title: "Security engineer",
    place: "Managed services provider",
    detail:
      "Moved from keeping networks up to keeping them defended — firewall policy, segmentation, and the first honest incident-response rotations.",
  },
  {
    period: "2021",
    title: "Senior network & security engineer",
    place: "Northwind Systems",
    detail:
      "Owned design authority for client infrastructure: segmentation standards, VPN estates, and a detection stack the SOC actually uses.",
  },
  {
    period: "2024",
    title: "Independent consultant",
    place: "Freelance",
    detail:
      "Now design and harden networks directly for clients, and still get paged for the interesting ones.",
  },
];

export interface ExperienceRole {
  company: string;
  title: string;
  dates: string;
  bullets: string[];
}

export const experience: ExperienceRole[] = [
  {
    company: "Independent consultant",
    title: "Network & Security Engineer",
    dates: "2024 — present",
    bullets: [
      "Designed and segmented a 600-seat corporate network across three sites, cutting lateral-movement paths identified in the previous audit.",
      "Ran a scoped penetration test for a logistics client; findings drove a remediation plan completed inside one quarter.",
      "Built a Python-based log-triage tool that reduced mean time to acknowledge alerts by roughly 40%.",
    ],
  },
  {
    company: "Northwind Systems",
    title: "Senior Network & Security Engineer",
    dates: "2021 — 2024",
    bullets: [
      "Led redesign of the client VPN estate to a zero-trust access model; removed 90% of legacy always-on access.",
      "Deployed and tuned a SIEM detection pipeline; cut false-positive rate by 60% in the first two quarters.",
      "Mentored four engineers through CCNA and Security+ certification paths.",
    ],
  },
  {
    company: "Helvetia Cloud",
    title: "Security Engineer",
    dates: "2018 — 2021",
    bullets: [
      "Conducted vulnerability assessments and remediation verification across 30+ cloud workloads.",
      "Responded to 120+ security incidents, from phishing campaigns to ransomware attempts; documented every one.",
      "Automated certificate-expiry monitoring in Bash, eliminating a recurring outage class.",
    ],
  },
  {
    company: "Regional ISP",
    title: "Network Operations Engineer",
    dates: "2015 — 2018",
    bullets: [
      "Operated core and edge routing for a regional access network; resolved 99.9% of incidents within SLA.",
      "Built the team's first runbook library, still in use two teams later.",
    ],
  },
];

export interface Project {
  slug: string;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "segmented-campus-redesign",
    title: "Segmented campus network redesign",
    summary:
      "Rebuilt a flat 400-node office network into VLAN-segmented zones with explicit firewall policy between them.",
    category: "Network architecture",
    tags: ["VLANs", "Firewall policy", "802.1X", "Cisco"],
    featured: true,
  },
  {
    slug: "sanitised-webapp-pentest",
    title: "Sanitised web application assessment",
    summary:
      "Scoped penetration test of an internal business application: recon, exploitation, and a remediation plan the client could actually execute.",
    category: "Security audit",
    tags: ["Burp Suite", "OWASP", "Reporting"],
    featured: true,
  },
  {
    slug: "home-lab-blueprint",
    title: "Home lab: detection engineering stack",
    summary:
      "A reproducible lab that generates realistic attack telemetry and detects it — the honest way to learn SOC work.",
    category: "Home lab",
    tags: ["Proxmox", "Splunk", "Atomic Red Team", "pfSense"],
    featured: true,
  },
  {
    slug: "siem-alert-triage-script",
    title: "SIEM alert triage script",
    summary:
      "Open-source Python tooling that enriches and deduplicates inbound alerts before an analyst ever sees them.",
    category: "Tooling",
    tags: ["Python", "API", "GitHub"],
  },
  {
    slug: "ctf-writeups",
    title: "CTF write-ups: Active Directory path",
    summary:
      "Write-ups from box-to-domain escalation challenges, with the defensive lesson each one teaches.",
    category: "CTF",
    tags: ["TryHackMe", "HTB", "Active Directory"],
  },
];

export interface CaseStudy {
  problem: string;
  approach: string[];
  tools: string[];
  outcome: string;
}

export const caseStudies: Record<string, CaseStudy> = {
  "segmented-campus-redesign": {
    problem:
      "A professional-services firm ran a flat L2 network: every workstation, printer, and IoT device could reach every other. A single compromised laptop meant the whole office was exposed.",
    approach: [
      "Mapped actual traffic for two weeks before touching anything — the written assumptions about who talks to whom were mostly wrong.",
      "Designed five VLAN zones (users, servers, voice, IoT, guest) with deny-by-default inter-zone policy on the core firewall.",
      "Rolled out 802.1X authentication so device identity, not just switch port, determines network access.",
      "Migrated site-by-site over a weekend window each, with rollback configs staged and tested beforehand.",
    ],
    tools: ["Cisco Catalyst", "pfSense", "RADIUS", "SolarWinds NPM", "Wireshark"],
    outcome:
      "Post-implementation scans showed zero reachable paths between untrusted zones. When a phishing attempt later landed on a user workstation, it could not pivot — the containment was the design working, not luck.",
  },
  "sanitised-webapp-pentest": {
    problem:
      "A logistics client wanted an honest answer about an internal web application before their next customer audit. Scope was strictly defined: the application and its API, nothing else on the network.",
    approach: [
      "Reconnaissance and authentication-flow mapping with Burp Suite; the app had three distinct user roles and a token refresh path nobody had reviewed.",
      "Tested for the OWASP Top 10 systematically: injection, broken access control, SSRF in a PDF-generation feature, and session handling flaws.",
      "Confirmed findings with minimal-impact proof of concept — enough to demonstrate, never enough to disrupt operations.",
      "Delivered a prioritised remediation plan mapped to effort, not just severity, so the client's two-person dev team could schedule it.",
    ],
    tools: ["Burp Suite Professional", "OWASP ZAP", "Nmap", "ffuf", "Postman"],
    outcome:
      "Four findings, one critical: an IDOR in the shipment-tracking endpoint that exposed other customers' data. Patched within 48 hours; the remaining three closed inside a month. The client passed their audit citing the remediation evidence.",
  },
  "home-lab-blueprint": {
    problem:
      "Reading about detection engineering is not the same as doing it. The lab exists to generate realistic attack telemetry on demand and prove detections actually fire — in a fully isolated environment.",
    approach: [
      "Base hypervisor on Proxmox with pfSense as the gateway, giving a real routed network rather than a flat virtual switch.",
      "Windows and Linux targets on segmented VLANs; Splunk ingests sysmon, firewall, and authentication logs.",
      "Atomic Red Team and custom scripts simulate TTPs; each detection is written as a SPL query tested against the generated telemetry.",
      "Everything is documented in Ansible so the whole lab rebuilds from scratch in an evening — the documentation is part of the exercise.",
    ],
    tools: ["Proxmox VE", "pfSense", "Splunk", "Sysmon", "Atomic Red Team", "Ansible", "Velociraptor"],
    outcome:
      "The lab runs a monthly 'attack and detect' cadence that has produced two published write-ups and a reusable detection library. It is also where I test every tool recommendation I make to clients — if it does not survive the lab, it does not go in the report.",
  },
  "siem-alert-triage-script": {
    problem:
      "SOC analysts were drowning in raw alerts — duplicates, missing context, and no enrichment — which meant real incidents queued behind noise.",
    approach: [
      "Built a Python pipeline that ingests alerts from the SIEM API, deduplicates by host+rule+time window, and enriches each with asset owner, exposure, and recent change data.",
      "Adds a confidence score so analysts see the most likely-real incidents first; everything is logged for later tuning.",
      "Designed to be SIEM-agnostic: tested against Splunk and Sentinel APIs, with the enrichment sources pluggable.",
    ],
    tools: ["Python", "Splunk API", "Microsoft Graph", "Docker", "pytest"],
    outcome:
      "In a two-week pilot the tool cut alert-review time per shift by roughly a third and surfaced two incidents that manual triage had deprioritised. Open-sourced on GitHub with a full README and sample data.",
  },
  "ctf-writeups": {
    problem:
      "Most CTF write-ups stop at 'here is the flag'. The useful part — what the box teaches about how defences actually fail — is usually missing.",
    approach: [
      "Documented three Active Directory escalation paths end-to-end: initial access, enumeration, privilege escalation, and the defensive control that would have caught each step.",
      "Each write-up maps the attack path to MITRE ATT&CK techniques so the defensive lesson is explicit, not implied.",
      "Published on TryHackMe and personal notes; the defensive mapping is what differentiates them from flag-posting.",
    ],
    tools: ["TryHackMe", "HackTheBox", "BloodHound", "Impacket", "CrackMapExec"],
    outcome:
      "The write-ups have been referenced in two internal training sessions. More importantly, each one changed how I configure the lab and client environments I work on — enumeration paths get closed before they get exploited.",
  },
};

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  verifyUrl?: string;
}

export const certifications: Certification[] = [
  // {
  //   name: "CISSP",
  //   issuer: "(ISC)²",
  //   date: "2023",
  //   credentialId: "123456",
  //   verifyUrl: "https://www.credly.com/badges/example-cissp",
  // },
  // {
  //   name: "OSCP",
  //   issuer: "OffSec",
  //   date: "2022",
  //   credentialId: "OSCP-123456",
  //   verifyUrl: "https://www.offsec.com/users/example",
  // },
  // {
  //   name: "CCNP Security",
  //   issuer: "Cisco",
  //   date: "2022",
  //   credentialId: "CSCO12345678",
  // },
  // {
  //   name: "CEH",
  //   issuer: "EC-Council",
  //   date: "2021",
  //   credentialId: "ECC123456789",
  // },
  {
    name: "Security+",
    issuer: "CompTIA",
    date: "2019",
    credentialId: "12345678",
    verifyUrl: "https://www.credly.com/badges/example-secplus",
  },
  {
    name: "CCNA",
    issuer: "Cisco",
    date: "2017",
    credentialId: "CSCO87654321",
  },
  // {
  //   name: "CySA+",
  //   issuer: "CompTIA",
  //   date: "2020",
  //   credentialId: "12345679",
  // },
  // {
  //   name: "PNPT",
  //   issuer: "TCM Security",
  //   date: "2023",
  //   credentialId: "PNPT-1234",
  //   verifyUrl: "https://certification.tcm-sec.com/example",
  // },
  {
    name: "AWS Security Specialty",
    issuer: "Amazon Web Services",
    date: "2024",
    credentialId: "AWS-Security-12345",
  },
];

export interface LabNote {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
}

export const labNotes: LabNote[] = [
  {
    slug: "splunk-detection-basics",
    title: "Writing your first useful SPL detection",
    date: "2025-09-14",
    excerpt:
      "Most beginner detections alert on everything. A practical walkthrough of starting from a real attack path and writing one query that fires only when it matters.",
  },
  {
    slug: "wireguard-site-to-site",
    title: "Site-to-site WireGuard under pfSense",
    date: "2025-06-02",
    excerpt:
      "Replacing a legacy IPsec tunnel with WireGuard: the config that worked, the MTU problem nobody warns you about, and the monitoring that proved it stable.",
  },
  {
    slug: "assume-breach-checklist",
    title: "An assume-breach checklist for small networks",
    date: "2025-03-21",
    excerpt:
      "You will be breached. This is the short list of controls that decides whether it is an incident or an extinction event — written for networks without a SOC.",
  },
];
