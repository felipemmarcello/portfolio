import type { SiteDictionary } from './types';

export const en: SiteDictionary = {
  locale: 'en',
  htmlLang: 'en',
  dateLocale: 'en-US',
  meta: {
    home: {
      title: 'Felipe Moraes — Computer Engineering, Software & Hardware',
      description:
        'Technical portfolio of Felipe Moraes, Computer Engineer (UniFacens, 2024). Software development, data analytics, corporate networks, and hardware maintenance in Sorocaba, Brazil.',
    },
    projects: {
      title: 'Projects & GitHub — Felipe Moraes',
      description:
        'Public GitHub repositories for Felipe Moraes synced through a Rust Cloudflare Worker with real language distribution.',
    },
    hardware: {
      title: 'Hardware Maintenance — Felipe Moraes (Sorocaba, Brazil)',
      description:
        'Workbench hardware services in Sorocaba, SP: thermal paste replacement, preventive cleaning, component upgrades, and diagnostics.',
    },
    experience: {
      title: 'Experience & Skills — Felipe Moraes',
      description:
        'Professional IT experience at Toyota Ramires Motors and Yees!, Computer Engineering degree from UniFacens, and technical skills matrix.',
    },
    contact: {
      title: 'Contact — Felipe Moraes',
      description: 'Contact Felipe Moraes via WhatsApp, email or LinkedIn.',
    },
  },
  nav: {
    skipToContent: 'Skip to main content',
    primaryLabel: 'Primary navigation',
    openMenu: 'Menu',
    closeMenu: 'Close',
    switchLangLabel: 'Switch to Portuguese',
    items: {
      home: { index: '01', label: 'Overview' },
      projects: { index: '02', label: 'Projects' },
      hardware: { index: '03', label: 'Hardware' },
      experience: { index: '04', label: 'Experience' },
      contact: { index: '05', label: 'Contact' },
    },
  },
  home: {
    headline: 'Computer Engineer',
    lead: 'I build software, automate tasks and analyze data. I also manage networks and repair computers in Sorocaba.',
    ctaProjects: 'View projects',
    featuredTitle: 'Featured projects',
    viewAllProjects: 'View all',
    hardwareTitle: 'Hardware services',
    hardwareLead: 'I service desktops and laptops in the Sorocaba area. I diagnose the issue, explain your options and agree on a quote with you before starting.',
    viewHardwarePage: 'Services and quotes',
    careerTitle: 'My background',
    careerLead: 'I started in IT support in 2022. Today I work with internal systems, Python automation and data analysis at Toyota Ramires Motors.',
    viewExperiencePage: 'Experience and education',
  },
  projects: {
    title: 'Projects & Languages',
    lead: 'Browse my public GitHub repositories or filter projects by language.',
    filterLabel: 'Filter projects by language',
    filterAll: 'All',
    statusSyncing: 'Syncing GitHub via Rust Worker…',
    statusLive: 'GitHub live · Rust Edge API',
    statusFallback: 'Verified local snapshot',
    openRepo: 'View on GitHub',
    openDemo: 'Live site',
    updatedLabel: 'Updated',
    starsLabel: 'stars',
    countAnnouncement: (shown, total, filter) =>
      `Showing ${shown} of ${total} projects (filter: ${filter}).`,
    emptyFilter: 'No projects match the selected language filter.',
  },
  hardware: {
    title: 'Hardware Maintenance',
    lead: 'Hands-on desktop and laptop servicing following disciplined bench checklists, compatibility checks, and thermal validation prior to hand-off.',
    serviceAreaBadge: 'Available in Sorocaba, SP & nearby region',
    services: [
      {
        code: 'HW-01',
        title: 'Thermal Paste Replacement',
        summary:
          'Removal of dried compound and precise application of high-conductivity thermal paste to cut operating temperatures and fan noise.',
        checklist: [
          'Die and heatsink cleaning with isopropyl alcohol',
          'Controlled application on CPU, GPU, and laptops',
          'Thermal pad and cooler mounting pressure inspection',
          'Idle and load temperature verification',
        ],
        target: 'Desktops, workstations, and laptops',
      },
      {
        code: 'HW-02',
        title: 'Full Preventive Cleaning',
        summary:
          'Careful disassembly to remove built-up dust across heatsinks, fans, and intake filters, restoring airflow efficiency.',
        checklist: [
          'Heatsink fins, fans, and dust filter cleaning',
          'ESD-safe internal dust removal',
          'Clean internal cable routing inside the chassis',
          'Visual inspection of connectors and fan bearings',
        ],
        target: 'Recommended every 6–12 months',
      },
      {
        code: 'HW-03',
        title: 'Component Installation & Upgrades',
        summary:
          'Hardware installation, compatibility validation, and configuration for targeted upgrades or full custom builds.',
        checklist: [
          'NVMe / SATA SSD and RAM upgrades (XMP/DOCP setup)',
          'Graphics card (GPU), CPU, and power supply (PSU)',
          'Air coolers, AIO liquid coolers, and case fans',
          'OS cloning or clean installation with drivers',
        ],
        target: 'Targeted upgrades or full custom builds',
      },
      {
        code: 'HW-04',
        title: 'Diagnostics & Stability',
        summary:
          'Root-cause troubleshooting for freezes, overheating, blue screens, or no-POST systems through component-level testing.',
        checklist: [
          'Controlled CPU/GPU thermal load inspection',
          'SSD/HDD health and RAM integrity verification',
          'BIOS / UEFI configuration and update when appropriate',
          'Straightforward findings report and repair options',
        ],
        target: 'Slow, unstable, or non-booting machines',
      },
    ],
    checklistHeading: 'Workbench checklist',
    targetLabel: 'Best for',
    processTitle: 'How servicing works',
    processSteps: [
      {
        step: '01',
        title: 'Initial triage',
        detail: 'Share your machine model, symptom, or the parts you want installed via WhatsApp or e-mail.',
      },
      {
        step: '02',
        title: 'Compatibility & quote',
        detail: 'Clear scope, turnaround time, and upfront pricing before any work starts.',
      },
      {
        step: '03',
        title: 'Workbench execution',
        detail: 'Cleaning, repasting, or component installation with ESD precautions and clean routing.',
      },
      {
        step: '04',
        title: 'Verification & hand-off',
        detail: 'Thermal checks, hardware recognition, and stability validation before delivery.',
      },
    ],
    ctaTitle: 'Need a service or hardware upgrade?',
    ctaLead:
      'Send a direct message with your machine details and the service you need (repaste, deep clean, or upgrade).',
    whatsappButton: 'Request quote on WhatsApp',
    emailButton: 'Send an e-mail',
    copyEmailButton: 'Copy e-mail',
    whatsappPrefill:
      'Hi Felipe! I saw your portfolio and would like to ask about hardware maintenance.',
    emailSubject: 'Hardware maintenance inquiry',
  },
  experience: {
    title: 'Experience & Skills',
    lead: 'Corporate IT experience, Computer Engineering degree from UniFacens, and a multidisciplinary engineering toolkit.',
    workTitle: 'Professional timeline',
    companies: [
      {
        company: 'Toyota Ramires Motors',
        totalSpan: 'Aug 2023 – Present',
        location: 'Sorocaba, SP · On-site',
        roles: [
          {
            title: 'Junior IT Support Analyst',
            employmentType: 'Full-time',
            period: 'Oct 2024 – Present',
            location: 'Sorocaba, SP',
            summary:
              'Cross-functional role spanning data analytics, internal software development, ERP support, corporate networking, and hardware.',
            focusAreas: [
              'Data Analytics (Power BI, ETL)',
              'Software Development',
              'Python (Scripts & Desktop Apps)',
              'ERP Systems',
              'Networks (Firewall, Wi-Fi, VPN)',
              'Windows Azure',
              'Asset & User Management',
              'Hardware',
            ],
          },
          {
            title: 'IT Intern',
            employmentType: 'Internship',
            period: 'Aug 2023 – Oct 2024',
            location: 'Sorocaba, SP',
            summary:
              'Hands-on foundation in BI, spreadsheet/script automation, infrastructure support, Linux servers, and workstation maintenance.',
            focusAreas: [
              'Data Analytics (BI)',
              'Scripting & Spreadsheet Automation',
              'ERP Systems',
              'Networks (Firewall, Wi-Fi)',
              'Linux Server',
              'Technical Support & Software Setup',
              'Asset & User Management',
              'Hardware Maintenance',
            ],
          },
        ],
      },
      {
        company: 'Yees!',
        totalSpan: 'Jul 2022 – Aug 2023 · 1 yr 2 mos',
        location: 'Sorocaba, SP',
        roles: [
          {
            title: 'IT Intern',
            employmentType: 'Internship',
            period: 'Jul 2022 – Aug 2023',
            location: 'Sorocaba, SP',
            summary:
              'Internal user technical support, workstation inventory tracking, and account/access lifecycle administration.',
            focusAreas: ['Technical Support', 'User & Asset Management', 'Systems Analysis'],
          },
        ],
      },
    ],
    educationTitle: 'Academic background',
    education: [
      {
        institution: 'Centro Universitário Facens (UniFacens)',
        degree: 'Bachelor of Science in Computer Engineering',
        period: 'Feb 2020 – Dec 2024',
        location: 'Sorocaba, SP, Brazil',
        notes:
          'Coursework spanning algorithms, computer architecture, relational databases, networking, statistics, software engineering, and hardware.',
      },
    ],
    skillsTitle: 'Technical domains',
    skillsLead: 'Organized by real production areas — no arbitrary skill percentage bars.',
    skillGroups: [
      {
        code: 'DOM-01',
        title: 'Data & Business Intelligence',
        items: [
          { label: 'Microsoft Power BI' },
          { label: 'ETL Pipelines' },
          { label: 'Relational Databases / SQL', iconKey: 'sql' },
          { label: 'Dashboards & Analytics' },
          { label: 'Statistics & Microsoft Excel' },
        ],
      },
      {
        code: 'DOM-02',
        title: 'Software & Automation',
        items: [
          { label: 'Python (Scripts & Desktop)', iconKey: 'python' },
          { label: 'JavaScript / TypeScript', iconKey: 'typescript' },
          { label: 'Rust (Cloudflare Workers / WASM)', iconKey: 'rust' },
          { label: 'Java / Spring Boot', iconKey: 'java' },
          { label: 'Astro / HTML / CSS', iconKey: 'astro' },
          { label: 'Systems Analysis & ERP' },
        ],
      },
      {
        code: 'DOM-03',
        title: 'Infrastructure & Networks',
        items: [
          { label: 'Firewalls, Wi-Fi & VPN' },
          { label: 'Windows Azure' },
          { label: 'Linux Server', iconKey: 'shell' },
          { label: 'Asset & User Management' },
          { label: 'Endpoint Security & Documentation' },
        ],
      },
      {
        code: 'DOM-04',
        title: 'Hardware & Workbench',
        items: [
          { label: 'Thermal Paste Replacement' },
          { label: 'Preventive & Corrective Cleaning' },
          { label: 'Component Installation & Upgrades' },
          { label: 'Thermal Diagnostics & Stability' },
          { label: 'Custom Builds & Technical Support' },
        ],
      },
    ],
  },
  contact: {
    title: 'What can we build together?',
    lead: 'Choose a project type to start a conversation on WhatsApp.',
    start: 'Start a project',
    general: 'Other inquiries',
    projects: {
      code: {
        title: 'Programming',
        description: 'Custom websites, apps, APIs and automation.',
        prefill: 'Hi Felipe! I’d like to discuss a programming project. My idea is…',
      },
      hardware: {
        title: 'Hardware',
        description: 'PC builds, upgrades, electronics and prototypes.',
        prefill: 'Hi Felipe! I’d like to discuss a hardware project. My idea is…',
      },
    },
    whatsappLabel: 'WhatsApp',
    emailLabel: 'Send E-mail',
    copyEmailLabel: 'Copy E-mail',
    copiedFeedback: 'E-mail address copied to clipboard.',
    loadingFeedback: 'Opening secure channel…',
    unavailableFeedback: 'Channel unavailable in this environment. Use LinkedIn or GitHub.',
    whatsappGeneralPrefill:
      'Hi Felipe! I found your portfolio and would like to connect.',
    emailGeneralSubject: 'Portfolio contact',
  },
  notFound: {
    code: 'ERROR 404',
    title: 'Route not found',
    lead: 'The requested path does not match any section of this portfolio.',
    backPt: 'Back to Home (PT-BR)',
    backEn: 'Back to Home (EN)',
  },
};
