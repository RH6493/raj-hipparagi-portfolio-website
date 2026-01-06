
import { AppData, SkillCategory } from './types';

export const INITIAL_DATA: AppData = {
  version: "1.0.7", 
  profile: {
    name: "Raj Hipparagi",
    title: "Senior Associate & Business Studies Student",
    tagline: "Global Catalyst driving process optimization, rigor, and deployment with a focus on sustainability.",
    bio: "I am a master's candidate in International Business with extensive experience in data analysis, operational improvement, and cross-functional collaboration. My background includes tracking performance metrics, identifying inefficiencies, and supporting process optimization in fast-paced international environments.\n\nI am a highly organized, detail-oriented professional eager to contribute to global teams in Marketing, Supply Chain, or Operations. Beyond my professional pursuits, I have a passion for photography, cooking, and team-building activities, bringing a positive and helping attitude to every project.",
    email: "raj15hipparagi@gmail.com",
    location: "Lille, France",
    avatarUrl: "./images/profile-image.jpg",
    heroImageUrl: "./images/banner-picture.jpg",
    resumeUrl: "./images/Raj-Hipparagi-website-resume.pdf",
    socials: {
      linkedin: "https://www.linkedin.com/in/raj-hipparagi/",
      github: "https://github.com/yourname",
    },
    hobbies: ['Photography', 'Cooking', 'Swimming', 'Arts', 'Football', 'Travel', 'Gaming'],
    interestCards: [
      {
        id: '1',
        title: 'Creative Portfolio',
        description: 'Visit my dedicated creative space to explore my photography, culinary journey, and artistic projects.',
        externalUrl: 'https://www.instagram.com/your-profile',
        iconType: 'camera'
      },
      {
        id: '2',
        title: 'Travel Journal',
        description: 'A collection of stories and insights from my journeys across different continents and cultures.',
        externalUrl: 'https://www.your-blog.com',
        iconType: 'plane'
      }
    ]
  },

  skills: [
    { id: '1', name: 'Microsoft Excel', category: SkillCategory.TOOLS, proficiency: 85 },
    { id: '2', name: 'Microsoft Office', category: SkillCategory.TOOLS, proficiency: 80 },
    { id: '3', name: 'Canva', category: SkillCategory.TOOLS, proficiency: 80 },
    { id: '4', name: 'MS Project, R & SPSS', category: SkillCategory.TOOLS, proficiency: 45 },
    { id: '9', name: 'Power BI', category: SkillCategory.TOOLS, proficiency: 60 },
    { id: '5', name: 'Advanced Excel: PivotTables & VLOOKUP', category: SkillCategory.TECHNICAL, proficiency: 85 },
    { id: '6', name: 'Generative AI', category: SkillCategory.TECHNICAL, proficiency: 90 },
    { id: '10', name: 'Data Visualization', category: SkillCategory.TECHNICAL, proficiency: 85 },
    { id: '7', name: 'Leadership', category: SkillCategory.SOFT, proficiency: 95 },
    { id: '8', name: 'Communication', category: SkillCategory.SOFT, proficiency: 95 },
    { id: '11', name: 'Team Collaboration', category: SkillCategory.SOFT, proficiency: 95 },
    { id: '15', name: 'Autonomy', category: SkillCategory.SOFT, proficiency: 90 },
    { id: '16', name: 'English', category: SkillCategory.LANGUAGES, proficiency: 100 },
    { id: '17', name: 'French', category: SkillCategory.LANGUAGES, proficiency: 30 },
    { id: '18', name: 'Hindi', category: SkillCategory.LANGUAGES, proficiency: 100 }
  ],

  projects: [
    {
      id: '1',
      title: 'PUMA Multi-Channel Marketing',
      description: 'A comprehensive brand and market analysis for the "Retail of Tomorrow" framework.',
      fullDescription: 'Analyzed brand DNA and market trends for PUMA. Tasked with simulating a brand launch in Nigeria, leading in-depth market research and strategy development. This project solidified my appreciation for strategic brand positioning and cross-continental marketing challenges.',
      technologies: ['Market Research', 'Canva', 'Generative AI'],
      skillsGained: ['Strategic Branding', 'Market Analysis', 'Cross-functional Collaboration'],
      imageUrl: './images/puma-logo.png',
      liveUrl: 'https://1drv.ms/p/c/fed99e5742dd5f8d/IQDGKjvXvYggTp-T9CXxh2wHAWO2SZaczzrJfgc2azBhC6c?e=ySCHh7',
      featured: true
    },
    {
      id: '2',
      title: 'Automotive Business Simulation',
      description: 'Managed a global automotive company simulation across three continents.',
      fullDescription: 'Operated an automobile business simulation against competitive teams. Focused on cumulative shareholder return and ESG scores. Our team ranked first in shareholder return and third in ESG ratings, demonstrating a balanced approach to profitability and social responsibility.',
      technologies: ['CESIM Simulation', 'Data Analytics'],
      skillsGained: ['Business Strategy', 'Decision Making', 'Competitor Analysis', 'ESG Reporting'],
      imageUrl: './images/cesim.jpeg',
      liveUrl: 'https://1drv.ms/b/c/fed99e5742dd5f8d/IQB3WfYCuWi5RaHciMangucZATF0hjj48yPEhkBcrejMAjE?e=FiIqg9',
      featured: true
    },
    {
      id: '3',
      title: 'Titan Watches Nigeria Launch',
      description: 'Strategic entry plan for the Indian watch giant into the Nigerian market.',
      fullDescription: 'Led research and analysis for market entry. Developed a localized marketing strategy including brand adaptation and advertising frameworks. The project highlighted the complexities of international trade and brand perception.',
      technologies: ['Microsoft PowerPoint', 'Market Analysis'],
      skillsGained: ['Branding', 'Market Entry Strategy', 'Presentation Skills'],
      liveUrl: 'https://1drv.ms/p/c/fed99e5742dd5f8d/IQC5OAlxTLuyS4Cp7Z8KcIsgAUy-i1Wp0hIiafHdbhwab2E?e=x0X7v8',
      imageUrl: './images/titan-vector-logo.png',
      featured: false
    }
  ],

  experiences: [
    {
      id: '1',
      role: 'Masters in International Business',
      organization: 'IÉSEG School of Management',
      location: 'Lille, France',
      startDate: 'Jan 2025',
      endDate: 'Present',
      current: true,
      description: [
        'Specializing in Marketing, Supply Chain, and Business Analytics.',
        'Current Academic Record: 14.92 / 20.0 (GPA: 3.87 / 4.0).',
        'Relevant Courses: Strategy & CSR, Financial Analytics, Intercultural Management.'
      ],
      type: 'Education'
    },
    {
      id: '2',
      role: 'Senior Associate (Revenue Cycle Officer)',
      organization: 'Inventurus Knowledge Solutions Ltd.',
      location: 'Mumbai, India',
      startDate: 'Jan 2022',
      endDate: 'Nov 2024',
      current: false,
      description: [
        '### Core Operations',
        'Managed end-to-end financial revenue cycles and full-cycle refund processing.',
        'Ensured strict adherence to TAT (Turn Around Time) and SLA (Service Level Agreements).',
        '### Technical Impact',
        'Mastery of core accounting entries and NextGen healthcare software.',
        'Utilized advanced Excel for KPI tracking and data presentation.',
        '### Leadership & Results',
        'Achieved a 75% reduction in process backlog within 6 months.',
        'Accelerated new hire onboarding by creating standardized training modules.',
        'Acted as a primary liaison for cross-functional communication with internal teams and clients.'
      ],
      type: 'Work'
    }
  ],

  theme: {
    primaryColor: '#0f172a',
    fontFamily: 'sans',
    heroLayout: 'split',
    darkMode: false
  }
};
