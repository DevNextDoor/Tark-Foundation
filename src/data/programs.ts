import { Landmark, MessageSquare, Scale, LucideIcon } from 'lucide-react';

export interface ProgramDetails {
  tagline?: string;
  overview: string;
  centralTheme?: {
    title: string;
    description: string;
  };
  sectionOneTitle?: string;
  sectionOneItems?: string[];
  sectionTwoTitle?: string;
  sectionTwoTags?: string[];
  timelineTitle?: string;
  timelineItems?: { date: string; event: string }[];
  vision?: string;
  footerText?: string;
}

export interface Program {
  id: string;
  title: string;
  badge?: string;
  description: string;
  image: string;
  icon: LucideIcon;
  isActive?: boolean; // true = currently active initiative (highlighted & shown first on /programs)
  isFuture?: boolean;

  // Registration & Action
  formUrl?: string;
  buttonText?: string;
  status?: boolean; // true = registration formUrl is open & clickable, false = shows disabled buttonText

  // Quick summary fields (used on overview cards)
  objectives?: string[];
  committees?: string[];
  topics?: string[];
  upcoming?: string[];
  impact?: string;

  // Detailed Modal info (used in popup views)
  details?: ProgramDetails;
}

/**
 * ══════════════════════════════════════════════════════════
 * PROGRAMS CONFIGURATION DATA
 * ══════════════════════════════════════════════════════════
 * Add, edit, or reorder programs here. Both Programs.tsx and
 * ProgramsPage.tsx automatically read from this list.
 */
export const primaryPrograms: Program[] = [
  {
    id: 'tark-shastra-yuva-sansad',
    title: 'TARK Shastra Yuva Sansad',
    badge: 'Featured Program',
    isActive: false,
    description: 'A prestigious two-day Youth Parliament bringing together aspiring leaders to engage in thoughtful simulations of democratic institutions.',
    image: '/TSYS.png',
    icon: Landmark,
    formUrl: 'https://forms.google.com/...YOUR_YOUTH_PARLIAMENT_FORM_ID...',
    buttonText: 'Completed',
    status: false,
    objectives: [
      'Cultivate critical thinking, analytical reasoning, and effective public communication',
      'Familiarise participants with democratic institutions and legislative procedures',
      'Bridge the gap between academic knowledge and civic participation'
    ],
    committees: ['Lok Sabha', 'Rajya Sabha', 'AIPPM', 'UNGA', 'National Press Committee'],
    impact: 'Through constructive debate and collaborative deliberation, the conference fostered mutual respect, inclusivity, ethical leadership, and responsible civic participation.',
    details: {
      overview: 'Tark Shastra Yuva Sansad was a two-day Youth Parliament held on 2nd and 3rd May 2026 at Shyam Lal College (Evening), University of Delhi. Anchored by NJLRII (National Journal for Legal Research and Innovative Ideas), the initiative provided a structured platform for participants to debate, deliberate upon, and present well-informed perspectives on social, political, economic, and environmental challenges.',
      sectionOneTitle: 'Objectives & Vision',
      sectionOneItems: [
        'Cultivate critical thinking, analytical reasoning, and effective public communication among students.',
        'Familiarise participants with the functioning of democratic institutions and legislative procedures.',
        'Bridge the gap between academic knowledge and civic participation by providing a realistic parliamentary environment.'
      ],
      sectionTwoTitle: 'Participating Committees',
      sectionTwoTags: ['Lok Sabha', 'Rajya Sabha', 'AIPPM', 'UNGA', 'National Press Committee'],
      footerText: 'Through constructive debate and collaborative deliberation, the conference fostered values of mutual respect, inclusivity, ethical leadership, and responsible civic participation.'
    }
  },
  {
    id: 'tark-vyuh',
    title: 'TARK Vyuh 6.0',
    badge: 'Featured Program',
    isActive: false,
    description: 'An elite online debate competition challenging young minds to engage with pressing social, ethical, and technological motions.',
    image: '/tark_vyuh.png',
    icon: MessageSquare,
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfh2d1WpKQEnQwXHQTf-fHPQCIO1ZU9pLhfl_e5xCwrjAw19Q/viewform',
    buttonText: 'Completed',
    status: false,
    objectives: [
      'Cultivate a culture of critical thinking, rational inquiry, and logical debate',
      'Develop confidence to express complex ideas and approach conflicting perspectives with empathy',
      'Build an interconnected community committed to reason and collaborative leadership'
    ],
    topics: [
      'THBT the platform economy creates more precarity than opportunity for workers.',
      'THBT the use of AI in criminal justice poses a greater threat to justice than it offers benefits.',
      'THBT governments should be held accountable for failing to protect women from gender-based violence.',
      'THBT individual identity is shaped more by social conditioning than by personal autonomy.',
      'THBT reservation policies should continue in competitive examinations.'
    ],
    impact: 'By encouraging highly informed discussion, TARK VYUH empowers youth to transform thoughtful ideas into real-world meaningful impact.',
    details: {
      overview: 'TARK VYUH is an upcoming online debate competition organised in collaboration with NJLRII, taking place on the 22nd and 23rd of August, 2026. The event provides an immersive digital platform for participants to challenge perspectives, engage in meaningful discourse, and strengthen key public speaking assets.',
      sectionOneTitle: 'Core Objectives',
      sectionOneItems: [
        'Cultivate a widespread culture of critical thinking, rational inquiry, and logical debate among youth.',
        'Develop absolute confidence to express complex ideas and approach conflicting perspectives with empathy.',
        'Build an interconnected community committed to reason, collaborative leadership, and positive civic change.'
      ],
      sectionTwoTitle: 'Debate Motions & Topics',
      sectionTwoTags: [
        'THBT the platform economy creates more precarity than opportunity for workers.',
        'THBT the use of AI in criminal justice poses a greater threat to justice than it offers benefits.',
        'THBT governments should be held accountable for failing to protect women from gender-based violence.',
        'THBT individual identity is shaped more by social conditioning than by personal autonomy.',
        'THBT reservation policies should continue in competitive examinations.'
      ],
      footerText: 'By encouraging highly informed discussion, TARK VYUH aspires to empower youth to transform thoughtful ideas into real-world meaningful impact.'
    }
  },
  {
    id: 'tark-niti',
    title: 'TARK NITI',
    badge: 'Policy Making Competition',
    isActive: true,
    description: 'Where Ideas Meet Governance. A policy-making initiative by TARK Foundation encouraging young minds to engage with pressing public issues and develop practical, research-driven policy solutions.',
    image: '/tark_niti.png',
    icon: Scale,
    formUrl: '', // Paste your registration Google Form URL here and set status: true when open
    buttonText: 'Edition 2027 · Coming Soon',
    status: false,
    objectives: [
      'Preliminary Round: Submission of a research-backed policy brief, evaluated through blind assessment.',
      'Final Round: Presentation and oral defense of shortlisted policy proposals before an expert panel, followed by cross-examination.'
    ],
    topics: [
      'Research & Problem Analysis',
      'Feasibility & Implementation',
      'Innovation & Social Impact',
      'Stakeholder Management',
      'Clarity of Presentation'
    ],
    impact: 'TARK NITI seeks to cultivate informed, solution-oriented individuals capable of translating critical thought into meaningful policy action.',
    details: {
      tagline: 'Where Ideas Meet Governance.',
      overview: 'TARK NITI is a policy-making initiative by TARK Foundation that encourages young minds to engage with pressing public issues and develop practical, research-driven policy solutions. It bridges the gap between academic understanding and real-world governance through critical analysis, collaborative thinking and policy formulation.',
      centralTheme: {
        title: 'Borders, Belonging and Protection: Balancing National Security, Humanitarian Responsibility and the Rights of Migrants and Refugees',
        description: 'The competition explores the complex intersection of national security, migration governance and humanitarian responsibility. Participants are challenged to develop balanced policy frameworks that address border security while safeguarding the rights and dignity of migrants and refugees.'
      },
      sectionOneTitle: 'Competition Structure',
      sectionOneItems: [
        'Preliminary Round: Submission of a research-backed policy brief, evaluated through blind assessment.',
        'Final Round: Presentation and oral defense of shortlisted policy proposals before an expert panel, followed by cross-examination.'
      ],
      sectionTwoTitle: 'Evaluation Criteria',
      sectionTwoTags: [
        'Research & Problem Analysis',
        'Feasibility & Implementation',
        'Innovation & Social Impact',
        'Stakeholder Management',
        'Clarity of Presentation'
      ],
      timelineTitle: 'Edition Timeline | 2027',
      timelineItems: [
        { date: '10 January', event: 'Policy Brief Submission Deadline' },
        { date: '17 January', event: 'Final Round Shortlisting' },
        { date: '24 January', event: 'Final Round' }
      ],
      vision: 'TARK NITI seeks to cultivate informed, solution-oriented individuals capable of translating critical thought into meaningful policy action. It provides a platform where ideas are challenged, perspectives are explored and solutions are developed with governance and public interest in mind.',
      footerText: 'TARK NITI — From Policy Challenges to Practical Solutions.'
    }
  }
];

export default primaryPrograms;
