import { Landmark, MessageSquare, Plus, LucideIcon } from 'lucide-react';

export interface ProgramDetails {
  overview: string;
  sectionOneTitle?: string;
  sectionOneItems?: string[];
  sectionTwoTitle?: string;
  sectionTwoTags?: string[];
  footerText?: string;
}

export interface Program {
  id: string;
  title: string;
  badge?: string;
  description: string;
  image: string;
  icon: LucideIcon;
  isActive?: boolean;
  isFuture?: boolean;

  // Registration & Action
  formUrl?: string;
  buttonText?: string;
  status?: boolean; // true = active/open for registration, false = completed / closed / coming soon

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
    isActive: true,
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
    isActive: true,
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
    id: 'future-initiatives',
    title: 'Future Initiatives',
    badge: 'Coming Soon',
    isFuture: true,
    description: 'Expanding our educational horizons to introduce specialized learning disciplines across regional and international landscapes.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=600&auto=format&fit=crop',
    icon: Plus,
    formUrl: '',
    buttonText: 'Coming Soon',
    status: false,
    upcoming: ['Model United Nations', 'Legal Research Programs', 'Policy Workshops', 'Leadership Bootcamps'],
    impact: 'Our long-term commitment remains centered entirely on nurturing informed, rational, and socially conscious leaders ready to contribute to public discourse.',
    details: {
      overview: 'We are continuously working behind the scenes to expand our academic and practical training architectures. These upcoming tracks aim to explore structural diplomacy, legal methodology, and advanced governance dynamics.',
      sectionOneTitle: 'What to Expect',
      sectionOneItems: [
        'Immersive simulations focusing on multi-lateral international frameworks.',
        'Hands-on guidance regarding analytical policy draftings and legal frameworks.',
        'Direct mentoring circles alongside accomplished industry professionals.'
      ],
      sectionTwoTitle: 'Planned Frameworks',
      sectionTwoTags: ['Model United Nations', 'Legal Research Programs', 'Policy Workshops', 'Leadership Bootcamps'],
      footerText: 'Our long-term commitment remains centered entirely on nurturing informed, rational, and socially conscious leaders ready to contribute to public discourse.'
    }
  }
];

export default primaryPrograms;
