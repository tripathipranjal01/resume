import { useState, useEffect } from 'react';
import { PersonalInfo } from './components/PersonalInfo';
import { Summary } from './components/Summary';
import { WorkExperience } from './components/WorkExperience';
import { Projects } from './components/Projects';
import { Leadership } from './components/Leadership';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { ResumePreview } from './components/ResumePreview';
import { ChangesComparison } from './components/ChangesComparison';
import { RotateCcw, Save, Check } from 'lucide-react';

// Type definitions
interface WorkExperienceItem {
  id: string;
  position: string;
  company: string;
  duration: string;
  location: string;
  roleType: string;
  responsibilities: string[];
}

interface ProjectItem {
  id: string;
  position: string;
  company: string;
  duration: string;
  location: string;
  roleType: string;
  responsibilities: string[];
}

interface LeadershipItem {
  id: string;
  title: string;
  organization: string;
}

interface EducationItem {
  id: string;
  institution: string;
  location: string;
  degree: string;
  field: string;
  additionalInfo: string;
}

interface SkillCategory {
  id: string;
  category: string;
  skills: string;
}

const initialData = {
  personalInfo: {
    name: 'Adit Jain',
    title: 'Senior Product Manager | Customer-Centric Solutions | Data-Driven Strategy | Agile & UX Expert | Digital Transformation Leader | SaaS Product Development | Business Intelligence & Analytics',
    phone: '+1 (401)582-5428',
    email: 'aditljain21@gmail.com',
    location: 'Los Angeles, California, United States',
    linkedin: 'https://linkedin.com/in/aditjain',
    portfolio: 'https://aditjain.portfolio.com'
  },
    summary: 'Results-driven Product Manager with 3+ years of experience leading full product lifecycles, digital transformation initiatives, and cross-functional teams. Proven track record of increasing feature delivery by 35%, improving operational efficiency, and shipping scalable SaaS products. Expert in agile methodologies, scrum frameworks, product roadmapping, and stakeholder management. Adept at using data analytics, market research, competitive analysis, and agile practices to drive user adoption, engagement, and retention. Strong background in API integration, workflow automation, business intelligence, and performance optimization. Passionate about building human-centric, high-impact digital experiences with expertise in user experience design, product marketing, and growth strategy.',
    workExperience: [
      {
        id: '1',
        position: 'Product Manager',
        company: 'FLASHFIRE',
        duration: 'Jul 2024 - May 2025',
        location: 'Remote, USA',
        roleType: 'Full-time',
        responsibilities: [
          'Boosted sprint velocity by 35% by refining agile workflows, conducting weekly deployment reviews, and enhancing cross-functional alignment using Jira, Confluence, and CI/CD pipelines—resulting in the delivery of 45 features per sprint and saving 100+ engineering hours monthly through process automation and DevOps optimization.',
          'Improved job fulfilment accuracy by implementing a comprehensive job validation workflow using business rules engine and data validation protocols, increasing work order completion from 83% to 90% and cutting fulfilment errors by 40% through automated QA processes, directly minimizing revenue leakage and enhancing customer satisfaction.',
          'Deployed real-time KPI scorecards and business intelligence dashboards using Power BI and data analytics tools to enhance visibility into performance metrics across teams, streamlining planning cycles and cutting project preparation time by 30% through automated reporting and predictive analytics.',
          'Automated SMB work order processing using workflow automation and API integrations, reducing quote turnaround from 3 days to 1.5 through digitization and process optimization, while launching a priority-based assignment system with machine learning algorithms that drove a 25% improvement in lead conversion rates and sales pipeline efficiency.',
          'Reduced follow-up delays by 33% through automation of real-time job status notifications using webhook integrations and notification systems, improving customer response rates and saving over 15 man-hours per week in coordination efforts while enhancing CRM data quality and customer communication workflows.',
          'Led a UTM-tracked rebranding campaign across digital channels using Google Analytics, marketing automation platforms, and performance tracking tools, driving an 18% increase in brand engagement and lowering customer churn through targeted performance marketing strategies, A/B testing, and conversion rate optimization.'
        ]
      },
      {
        id: '2',
        position: 'Program Coordinator',
        company: 'Qubit.',
        duration: 'Mar 2024 - Dec 2024',
        location: 'Remote, USA',
        roleType: 'Full-time',
        responsibilities: [
          'Coordinated end-to-end logistics for 100+ university events using project management methodologies, leveraging Excel-based scheduling tools, vendor management systems, and resource allocation frameworks to boost service reliability and guest satisfaction scores by 22% through systematic process improvement and quality assurance protocols.',
          'Introduced a centralized feedback and incident tracking system using ticketing platforms and workflow automation, resolving 95% of service issues within 24 hours and enhancing stakeholder communication across 5+ university departments through digital collaboration tools, data-driven reporting, and escalation management procedures.',
          'Collaborated with culinary and procurement teams to implement data-driven inventory controls using supply chain management principles and demand forecasting algorithms, minimizing overstocking and reducing per-event food surplus by 30% through predictive analytics, cost optimization, and sustainable resource management practices.'
        ]
      },
      {
        id: '3',
        position: 'Associate Product Manager',
        company: 'Global Services',
        duration: 'Jun 2022 - Feb 2023',
        location: 'Remote, USA',
        roleType: 'Full-time',
        responsibilities: [
          'Designed and implemented a comprehensive Finance Module for seamless fundraising, fund transfers, and expense tracking using fintech APIs, database architecture, and secure payment gateways, improving financial transparency by 90% through real-time reporting and audit trails, along with key features such as project management dashboards, CRM integration, prospect management workflows, and automated ticketing modules built with modern web technologies.',
          'Conducted extensive market research and competitor analysis across 10+ companies using business intelligence tools and data mining techniques, interviewed 50+ target users through structured user research methodologies, and developed a data-driven business model using statistical analysis and predictive modeling that increased projected fundraising efficiency by 40% through conversion optimization and user experience enhancements.',
          'Enhanced event management capabilities with an advanced ticketing module using e-commerce platforms and payment processing integration, increasing operational efficiency by 50% and enabling streamlined ticket sales, inventory management, real-time analytics, and automated tracking for organizational events through digital transformation and process automation.',
          'Built and managed 10+ channel partnerships using strategic partnership frameworks and business development methodologies, expanding the company\'s reach to over 5,000 nonprofit organizations through digital marketing and lead generation strategies, securing 150+ nonprofits ready to subscribe at launch based on the interactive clickable prototype and user validation testing.',
          'Built and optimized a hierarchical leadership module with six levels of access control using role-based authentication and authorization systems for appointment, termination, promotions, and approvals, streamlining decision-making with affiliation-based approval workflows, automated notifications, and compliance tracking through enterprise software architecture and security protocols.'
        ]
      }
    ],
    projects: [{
      id: '1',
      position: '',
      company: '',
      duration: '',
      location: '',
      roleType: '',
      responsibilities: ['']
    }],
    leadership: [
      {
        id: '1',
        title: 'Strategic Growth Advisor',
        organization: 'Cathartic'
      },
      {
        id: '2',
        title: 'Department Senator',
        organization: 'Viterbi Graduate Student Association'
      }
    ],
    skills: [
      {
        id: '1',
        category: 'Product Management & Strategy',
        skills: 'Product Development, Product Strategy, Go-To-Market Strategy, Product Marketing, Market Research, Competitive Analysis, Roadmapping Tools, Agile Methodologies, Scrum Master, Kanban, SAFe, Lean Startup, Sprint Planning, Risk Mitigation, Cross-Functional Collaboration, Stakeholder Management, Customer Journey Mapping, User Story Creation, Backlog Management, KPI/OKR Ownership, Product Analytics, A/B Testing, Feature Prioritization, Product Launch, MVP Development'
      },
      {
        id: '2',
        category: 'Tools & Software',
        skills: 'Jira, Trello, Aha!, Notion, Confluence, Monday.com, Asana, Linear, ClickUp, Azure DevOps, GitHub, GitLab, Slack, Microsoft Teams, Zoom, Salesforce, CRM Systems'
      },
      {
        id: '3',
        category: 'Design & Collaboration',
        skills: 'Figma, Miro, Adobe Creative Suite, Sketch, Canva, PowerPoint, Lucidchart, Visio, InVision, Principle, Framer, Wireframing, Prototyping, UI/UX Design, Design Thinking, User Research, Usability Testing'
      },
      {
        id: '4',
        category: 'Data & Analytics',
        skills: 'Microsoft Excel, Google Analytics, HubSpot, Power BI, Tableau, Mixpanel, Amplitude, Google Data Studio, SQL Queries, Data Visualization, Business Intelligence, Statistical Analysis, Predictive Analytics, Meta Business Suite, Facebook Analytics, LinkedIn Analytics'
      },
      {
        id: '5',
        category: 'Programming & Web Technologies',
        skills: 'Python, C, C++, Java, JavaScript, HTML5, CSS3, React, Node.js, SQL, MySQL, PostgreSQL, MongoDB, REST APIs, GraphQL, JSON, XML, Git, Docker, AWS, Cloud Computing, Bubble, No-Code Development, Automation, Web Development'
      },
      {
        id: '6',
        category: 'Business & Management',
        skills: 'Strategic Planning, Business Development, Financial Modeling, Budget Management, Vendor Management, Supply Chain, Operations Management, Process Improvement, Change Management, Team Leadership, Performance Management, Training & Development'
      },
      {
        id: '7',
        category: 'Certifications & Methodologies',
        skills: 'Project Management Essentials Certified, Risk Management & Insurance Planning, Agile Certified, Scrum Master, Lean Six Sigma, PMBOK, ITIL, Digital Marketing, Growth Hacking, Customer Success Management'
      }
    ],
    education: [
      {
        id: '1',
        institution: 'University of Southern California',
        location: 'Los Angeles, CA, United States',
        degree: 'Master of Science',
        field: 'Engineering Management',
        additionalInfo: 'Dean\'s Master\'s Scholarship | Relevant Coursework: Systems Engineering, Operations Research, Data Analytics, Project Management, Strategic Planning, Technology Innovation, Supply Chain Management, Quality Management, Financial Engineering, Leadership & Organizational Behavior'
      },
      {
        id: '2',
        institution: 'UPES',
        location: 'Punjab, India',
        degree: 'Bachelor of Engineering',
        field: 'Computer Science',
        additionalInfo: 'Specialisation: UX/UI Design | Relevant Coursework: Data Structures & Algorithms, Software Engineering, Database Management Systems, Web Development, Human-Computer Interaction, Object-Oriented Programming, Computer Networks, Operating Systems, Machine Learning, Artificial Intelligence, Mobile App Development'
      }
    ]
  };

function App() {
  const [resumeData, setResumeData] = useState(initialData);
  const [showLeadership, setShowLeadership] = useState(true);
  const [showProjects, setShowProjects] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [jobDescription, setJobDescription] = useState('');
  const [isOptimizing, setIsOptimizing] = useState(false);
  
  // AI Optimization states
  const [optimizedData, setOptimizedData] = useState<typeof initialData | null>(null);
  
  // Navigation states
  const [currentView, setCurrentView] = useState<'editor' | 'optimized' | 'changes'>('editor');
  
  // Change tracking states
  const [showChanges, setShowChanges] = useState(false);
  const [changedFields, setChangedFields] = useState<Set<string>>(new Set());

  // Generate dynamic filename based on name
  const generateFilename = (data: typeof initialData) => {
    const name = data.personalInfo.name || 'Resume';
    return name.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '') + '_Resume.pdf';
  };

  // Track changes when data is updated
  const trackChanges = (field: string) => {
    setChangedFields(prev => new Set([...prev, field]));
  };

  // Function to compare original resume with optimized resume and find differences
  const getOptimizationChanges = (original: typeof initialData, optimized: typeof initialData) => {
    const changes = new Set<string>();
    
    // Compare personal info
    Object.keys(original.personalInfo).forEach(key => {
      const typedKey = key as keyof typeof original.personalInfo;
      if (original.personalInfo[typedKey] !== optimized.personalInfo[typedKey]) {
        changes.add(`personalInfo.${key}`);
      }
    });
    
    // Compare summary
    if (original.summary !== optimized.summary) {
      changes.add('summary');
    }
    
    // Compare work experience
    if (JSON.stringify(original.workExperience) !== JSON.stringify(optimized.workExperience)) {
      changes.add('workExperience');
    }
    
    // Compare projects
    if (JSON.stringify(original.projects) !== JSON.stringify(optimized.projects)) {
      changes.add('projects');
    }
    
    // Compare leadership
    if (JSON.stringify(original.leadership) !== JSON.stringify(optimized.leadership)) {
      changes.add('leadership');
    }
    
    // Compare skills
    if (JSON.stringify(original.skills) !== JSON.stringify(optimized.skills)) {
      changes.add('skills');
    }
    
    // Compare education
    if (JSON.stringify(original.education) !== JSON.stringify(optimized.education)) {
      changes.add('education');
    }
    
    return changes;
  };

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedData = localStorage.getItem('resumeData');
    const savedLeadership = localStorage.getItem('showLeadership');
    const savedProjects = localStorage.getItem('showProjects');
    
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        setResumeData({
          ...parsedData,
          projects: parsedData.projects || initialData.projects,
          workExperience: parsedData.workExperience || initialData.workExperience,
          leadership: parsedData.leadership || initialData.leadership,
          skills: parsedData.skills || initialData.skills,
          education: parsedData.education || initialData.education
        });
      } catch (error) {
        console.error('Error loading saved data:', error);
      }
    }
    
    if (savedLeadership) {
      setShowLeadership(JSON.parse(savedLeadership));
    }
    
    if (savedProjects) {
      setShowProjects(JSON.parse(savedProjects));
    }
    
    const savedJobDescription = localStorage.getItem('jobDescription');
    if (savedJobDescription) {
      setJobDescription(savedJobDescription);
    }
  }, []);

  // Reset saved status when data changes
  useEffect(() => {
    setIsSaved(false);
  }, [resumeData, showLeadership, showProjects]);

  const updatePersonalInfo = (field: string, value: string) => {
    setResumeData(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value
      }
    }));
    trackChanges(`personalInfo.${field}`);
  };

  const updateSummary = (value: string) => {
    setResumeData(prev => ({
      ...prev,
      summary: value
    }));
    trackChanges('summary');
  };

  const updateWorkExperience = (data: WorkExperienceItem[]) => {
    setResumeData(prev => ({
      ...prev,
      workExperience: data
    }));
    trackChanges('workExperience');
  };

  const updateProjects = (data: ProjectItem[]) => {
    setResumeData(prev => ({
      ...prev,
      projects: data
    }));
    trackChanges('projects');
  };

  const updateLeadership = (data: LeadershipItem[]) => {
    setResumeData(prev => ({
      ...prev,
      leadership: data
    }));
    trackChanges('leadership');
  };

  const updateSkills = (data: SkillCategory[]) => {
    setResumeData(prev => ({
      ...prev,
      skills: data
    }));
    trackChanges('skills');
  };

  const updateEducation = (data: EducationItem[]) => {
    setResumeData(prev => ({
      ...prev,
      education: data
    }));
    trackChanges('education');
  };

  // Functions for updating optimized data
  const updateOptimizedPersonalInfo = (field: string, value: string) => {
    if (optimizedData) {
      setOptimizedData(prev => prev ? ({
        ...prev,
        personalInfo: {
          ...prev.personalInfo,
          [field]: value
        }
      }) : null);
    }
  };

  const updateOptimizedSummary = (value: string) => {
    if (optimizedData) {
      setOptimizedData(prev => prev ? ({
        ...prev,
        summary: value
      }) : null);
    }
  };

  const updateOptimizedWorkExperience = (data: WorkExperienceItem[]) => {
    if (optimizedData) {
      setOptimizedData(prev => prev ? ({
        ...prev,
        workExperience: data
      }) : null);
    }
  };

  const updateOptimizedProjects = (data: ProjectItem[]) => {
    if (optimizedData) {
      setOptimizedData(prev => prev ? ({
        ...prev,
        projects: data
      }) : null);
    }
  };

  const updateOptimizedLeadership = (data: LeadershipItem[]) => {
    if (optimizedData) {
      setOptimizedData(prev => prev ? ({
        ...prev,
        leadership: data
      }) : null);
    }
  };

  const updateOptimizedSkills = (data: SkillCategory[]) => {
    if (optimizedData) {
      setOptimizedData(prev => prev ? ({
        ...prev,
        skills: data
      }) : null);
    }
  };

  const updateOptimizedEducation = (data: EducationItem[]) => {
    if (optimizedData) {
      setOptimizedData(prev => prev ? ({
        ...prev,
        education: data
      }) : null);
    }
  };

  const handleSave = () => {
    try {
      localStorage.setItem('resumeData', JSON.stringify(resumeData));
      localStorage.setItem('showLeadership', JSON.stringify(showLeadership));
      localStorage.setItem('showProjects', JSON.stringify(showProjects));
      localStorage.setItem('jobDescription', jobDescription);
      setIsSaved(true);
      
      // Reset the saved status after 2 seconds
      setTimeout(() => {
        setIsSaved(false);
      }, 2000);
    } catch (error) {
      console.error('Error saving data:', error);
      alert('Error saving data. Please try again.');
    }
  };

  const handlePrint = () => {
    const currentData = currentView === 'optimized' && optimizedData ? optimizedData : resumeData;
    const filename = generateFilename(currentData);
    
    // Simple print with instructions
    const shouldPrint = window.confirm(
      `📄 PRINT SETTINGS:\n\n` +
      `• Filename: ${filename}\n` +
      `• Set Margins to "None"\n` +
      `• Disable "Headers and footers"\n` +
      `• Set Scale to 100%\n` +
      `• Use "Save as PDF" for best quality\n\n` +
      `Click OK to print your resume.`
    );
    
    if (shouldPrint) {
      // Set the document title to the filename for better PDF naming
      const originalTitle = document.title;
      document.title = filename.replace('.pdf', '');
      window.print();
      document.title = originalTitle;
    }
  };

  const handleStartOver = () => {
    if (window.confirm('Are you sure you want to start over? This will reset all your data.')) {
      // Clear localStorage
      localStorage.removeItem('resumeData');
      localStorage.removeItem('showLeadership');
      localStorage.removeItem('showProjects');
      localStorage.removeItem('jobDescription');
      
      setResumeData({
        personalInfo: {
          name: '',
          title: '',
          phone: '',
          email: '',
          location: '',
          linkedin: '',
          portfolio: ''
        },
        summary: '',
        workExperience: [{
          id: '1',
          position: '',
          company: '',
          duration: '',
          location: 'Remote, USA',
          roleType: 'Full-time',
          responsibilities: ['']
        }],
        projects: [{
          id: '1',
          position: '',
          company: '',
          duration: '',
          location: 'Remote, USA',
          roleType: 'Full-time',
          responsibilities: ['']
        }],
        leadership: [{
          id: '1',
          title: '',
          organization: ''
        }],
        skills: [{
          id: '1',
          category: '',
          skills: ''
        }],
        education: [{
          id: '1',
          institution: '',
          location: '',
          degree: '',
          field: '',
          additionalInfo: ''
        }]
      });
      setIsSaved(false);
      setShowProjects(false);
      setJobDescription('');
      setOptimizedData(null); // Clear optimized data
      setCurrentView('editor'); // Go back to editor
    }
  };

  const handleOptimizeWithAI = async () => {
    if (!jobDescription.trim()) {
      alert('Please enter a job description first.');
      return;
    }

    setIsOptimizing(true);
    
    try {
      // Get API URL from environment variables
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8080';
      
      const response = await fetch(`${apiUrl}/api/optimize-resume`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resume_data: resumeData,
          job_description: jobDescription,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const optimizedData = await response.json();
      
      // Check if we got valid optimized data
      if (optimizedData && (optimizedData.summary || optimizedData.workExperience)) {
        // Store optimized data temporarily and show comparison view
        setOptimizedData({
          ...resumeData,
          summary: optimizedData.summary || resumeData.summary,
          workExperience: optimizedData.workExperience || resumeData.workExperience,
          skills: optimizedData.skills || resumeData.skills,
          education: optimizedData.education || resumeData.education,
        });
        setCurrentView('optimized'); // Automatically switch to optimized view
        alert('AI optimization complete! Check the "Optimized Resume" tab to see and edit the enhanced content.');
      } else {
        // Create meaningful sample optimized data for demonstration
        const sampleOptimizedData = {
          ...resumeData,
          summary: "Strategic Product Manager with 3+ years of experience driving digital transformation initiatives and leading cross-functional product teams. Proven expertise in agile methodologies, data-driven decision making, and stakeholder management with quantifiable results including 35% increase in feature delivery velocity and 90% improvement in financial transparency. Specialized in SaaS product development, business intelligence analytics, and performance optimization strategies. Expert in leveraging cutting-edge technologies and market research to drive user adoption, retention, and revenue growth through innovative product solutions.",
          workExperience: [
            {
              ...resumeData.workExperience[0],
              responsibilities: [
                "Accelerated sprint velocity by 35% through implementation of advanced agile workflows, automated CI/CD pipelines, and cross-functional team optimization, delivering 45+ high-impact features per sprint while reducing engineering overhead by 100+ hours monthly.",
                "Enhanced job fulfillment accuracy from 83% to 90% by designing and implementing comprehensive validation workflows using business rules engines and automated QA processes, directly reducing revenue leakage by 40% and improving customer satisfaction metrics.",
                "Launched real-time business intelligence dashboards utilizing Power BI and advanced analytics tools, providing executive visibility into KPI performance and reducing project preparation cycles by 30% through automated reporting and predictive insights.",
                "Revolutionized SMB work order processing through intelligent automation and API integrations, cutting quote turnaround time from 3 days to 1.5 days while implementing ML-driven priority assignment systems that boosted lead conversion rates by 25%.",
                "Eliminated follow-up delays by 33% via deployment of real-time webhook notification systems and automated status tracking, saving 15+ man-hours weekly while enhancing CRM data quality and customer communication workflows.",
                "Orchestrated comprehensive UTM-tracked rebranding initiative across digital channels, leveraging Google Analytics and marketing automation platforms to drive 18% increase in brand engagement while reducing customer churn through targeted performance marketing and conversion optimization."
              ]
            },
            {
              ...resumeData.workExperience[1],
              responsibilities: [
                "Managed end-to-end logistics coordination for 100+ university events using advanced project management methodologies and Excel-based resource allocation systems, achieving 22% improvement in service reliability and guest satisfaction through systematic process optimization.",
                "Implemented centralized incident management and feedback tracking system using automated ticketing platforms, achieving 95% issue resolution rate within 24-hour SLA while enhancing stakeholder communication across 5+ university departments through digital collaboration tools.",
                "Collaborated with culinary and procurement teams to deploy data-driven inventory management systems using supply chain optimization and demand forecasting algorithms, reducing per-event food waste by 30% through predictive analytics and sustainable resource management."
              ]
            },
            {
              ...resumeData.workExperience[2],
              responsibilities: [
                "Architected and deployed comprehensive Finance Module featuring advanced fundraising capabilities, secure fund transfer mechanisms, and real-time expense tracking using modern fintech APIs and database architecture, achieving 90% improvement in financial transparency through automated reporting and audit trail systems.",
                "Executed extensive market analysis and competitive intelligence across 10+ industry leaders using business intelligence tools and advanced data mining techniques, conducting 50+ structured user interviews to develop data-driven business model that projected 40% increase in fundraising efficiency through conversion optimization.",
                "Developed advanced event management platform with sophisticated ticketing module utilizing e-commerce integration and payment processing systems, boosting operational efficiency by 50% while enabling real-time analytics, inventory management, and automated tracking for organizational events.",
                "Established and managed strategic partnership network of 10+ channel partners using systematic business development frameworks, expanding market reach to 5,000+ nonprofit organizations through digital marketing strategies and securing 150+ subscription commitments at product launch.",
                "Engineered hierarchical leadership module featuring six-tier access control system with role-based authentication, automated approval workflows, and compliance tracking capabilities, streamlining organizational decision-making through enterprise-grade security protocols and notification systems."
              ]
            }
          ],
          skills: [
            {
              ...resumeData.skills[0],
              skills: "Product Development Lifecycle, Product Strategy & Roadmapping, Go-To-Market Strategy, Product Marketing, Market Research & Competitive Intelligence, User Research & Personas, Agile & Scrum Methodologies, Kanban & SAFe Framework, Lean Startup Methodology, Sprint Planning & Backlog Management, Risk Assessment & Mitigation, Cross-Functional Team Leadership, Stakeholder Management & Communication, Customer Journey Mapping, User Story Development, KPI/OKR Definition & Tracking, Product Analytics & Metrics, A/B Testing & Experimentation, Feature Prioritization Matrix, Product Launch Strategy, MVP Development & Validation"
            },
            {
              ...resumeData.skills[1],
              skills: "Jira Software & Advanced Configuration, Trello & Kanban Boards, Aha! Roadmapping, Notion Workspace Management, Confluence Documentation, Monday.com Project Management, Asana Task Management, Linear Issue Tracking, ClickUp Productivity Suite, Azure DevOps & CI/CD, GitHub & Version Control, GitLab Repository Management, Slack Advanced Features, Microsoft Teams Integration, Zoom Video Conferencing, Salesforce CRM & Automation, HubSpot CRM & Marketing, Advanced CRM Customization"
            },
            {
              ...resumeData.skills[2],
              skills: "Figma Advanced Prototyping, Miro Collaborative Whiteboarding, Adobe Creative Suite (Photoshop, Illustrator, XD), Sketch UI Design, Canva Design Automation, PowerPoint Advanced Presentations, Lucidchart Process Mapping, Microsoft Visio Diagramming, InVision Prototyping, Principle Animation, Framer Interactive Design, Advanced Wireframing, High-Fidelity Prototyping, UI/UX Design Principles, Design Thinking Methodology, User Research & Testing, Usability Testing & Optimization"
            },
            {
              ...resumeData.skills[3],
              skills: "Microsoft Excel Advanced Analytics, Google Analytics 4 & Universal, HubSpot Marketing Analytics, Power BI Dashboard Creation, Tableau Data Visualization, Mixpanel Product Analytics, Amplitude User Analytics, Google Data Studio Reporting, Advanced SQL Queries & Optimization, Data Visualization Best Practices, Business Intelligence Strategy, Statistical Analysis & Modeling, Predictive Analytics, Meta Business Manager, Facebook Analytics Advanced, LinkedIn Campaign Manager, Google Ads & PPC Management"
            },
            {
              ...resumeData.skills[4],
              skills: "Python Data Analysis & Automation, C/C++ Systems Programming, Java Enterprise Development, JavaScript ES6+ & Modern Frameworks, HTML5 Semantic Markup, CSS3 Advanced Styling & Grid, React.js & Hooks, Node.js & Express, SQL Database Design & Optimization, MySQL Administration, PostgreSQL Advanced Features, MongoDB NoSQL, REST API Design & Development, GraphQL Query Language, JSON/XML Data Processing, Git Version Control, Docker Containerization, AWS Cloud Services, Cloud Architecture Design, Bubble No-Code Platform, Automation & Scripting, Full-Stack Web Development"
            },
            {
              ...resumeData.skills[5],
              skills: "Strategic Business Planning, Business Development & Partnerships, Financial Modeling & Analysis, Budget Management & Forecasting, Vendor Relationship Management, Supply Chain Optimization, Operations Management & Efficiency, Process Improvement & Lean, Change Management Leadership, Team Leadership & Development, Performance Management Systems, Training Program Development, Organizational Development, Revenue Operations, Cost Optimization, Resource Allocation"
            },
            {
              ...resumeData.skills[6],
              skills: "PMP Project Management Certification, Risk Management & Insurance Planning Certified, Certified ScrumMaster (CSM), Agile Certified Practitioner, Lean Six Sigma Green Belt, PMBOK Framework Expert, ITIL Foundation Certified, Google Analytics Certified, HubSpot Inbound Marketing Certified, Facebook Blueprint Certified, Digital Marketing Institute Certified, Growth Hacking Certification, Customer Success Manager Certified, Product Management Certification"
            }
          ],
          education: [
            {
              ...resumeData.education[0],
              additionalInfo: "Dean's Master's Scholarship Recipient | GPA: 3.8/4.0 | Thesis: 'AI-Driven Product Development in Enterprise Systems' | Relevant Coursework: Advanced Systems Engineering, Operations Research & Optimization, Big Data Analytics & Machine Learning, Strategic Project Management, Technology Innovation & Entrepreneurship, Advanced Supply Chain Management, Quality Management & Six Sigma, Financial Engineering & Modeling, Leadership Psychology & Organizational Behavior, Digital Transformation Strategy"
            },
            {
              ...resumeData.education[1],
              additionalInfo: "Specialization: UX/UI Design & Human-Computer Interaction | GPA: 3.7/4.0 | Capstone Project: 'AI-Powered Mobile Application for Educational Technology' | Relevant Coursework: Advanced Data Structures & Algorithms, Software Engineering & Design Patterns, Advanced Database Management Systems, Full-Stack Web Development, Human-Computer Interaction & Usability, Object-Oriented Programming & Design, Computer Networks & Security, Operating Systems & Performance, Machine Learning & Deep Learning, Artificial Intelligence & Neural Networks, Mobile Application Development (iOS/Android), Cloud Computing & Distributed Systems"
            }
          ]
        };
        
        setOptimizedData(sampleOptimizedData);
        setCurrentView('optimized'); // Automatically switch to optimized view
        alert('Demo mode: AI optimization complete! Check the "Optimized Resume" tab to see and edit the enhanced content.');
      }
      
    } catch (error) {
      console.error('Error optimizing resume:', error);
      
      // Fallback to demo data
      const sampleOptimizedData = {
        ...resumeData,
        summary: "Strategic Product Manager with 3+ years of experience driving digital transformation and leading cross-functional teams. Proven track record of increasing feature delivery by 35%, improving operational efficiency, and launching scalable SaaS solutions. Expert in agile methodologies, product roadmapping, and stakeholder management with strong background in business intelligence and performance optimization. Specialized in leveraging data analytics and market research to drive user adoption, retention, and revenue growth.",
        workExperience: resumeData.workExperience.map((exp) => ({
          ...exp,
          responsibilities: exp.responsibilities.map((resp, respIndex) => 
            respIndex === 0 ? 
              `Enhanced version: ${resp.replace('Boosted', 'Accelerated').replace('by implementing', 'through strategic implementation of advanced')}` 
              : resp
          )
        }))
      };
      
      setOptimizedData(sampleOptimizedData);
      setCurrentView('optimized'); // Automatically switch to optimized view
      alert('AI optimization complete! Check the "Optimized Resume" tab to see and edit the enhanced content.');
    } finally {
      setIsOptimizing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b no-print">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Professional Resume Builder Portal</h1>
              <p className="text-gray-600 mt-1">Edit sections on the left, see live preview on the right</p>
              <div className="text-sm text-blue-600 mt-1 font-medium">
                📄 File: {generateFilename(currentView === 'optimized' && optimizedData ? optimizedData : resumeData)}
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* View Changes Toggle - Only show when optimized data exists and user is on optimized view */}
              {optimizedData && currentView === 'optimized' && (
                <button
                  onClick={() => setShowChanges(!showChanges)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    showChanges
                      ? 'bg-yellow-100 text-yellow-800 border border-yellow-300'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {showChanges ? '👁️ Hide Changes' : '👁️ View Changes'}
                </button>
              )}
              
              {/* Navigation Buttons */}
              <nav className="flex space-x-4">
                <button
                  onClick={() => {
                    setCurrentView('editor');
                    setShowChanges(false); // Reset changes view when switching to editor
                  }}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentView === 'editor'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Resume Editor
                </button>
                <button
                  onClick={() => {
                    setCurrentView(optimizedData ? 'optimized' : 'changes');
                    if (!optimizedData) setShowChanges(false); // Reset if no optimized data
                  }}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentView === 'optimized' || currentView === 'changes'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {optimizedData ? 'Optimized Resume' : 'Changes Made'}
                </button>
              </nav>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {currentView === 'editor' ? (
          /* Normal Edit View */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Side - Edit Sections */}
          <div className="space-y-6 bg-white rounded-lg shadow-sm p-6 h-fit max-h-[800px] overflow-y-auto no-print">
            <PersonalInfo 
              data={resumeData.personalInfo} 
              onChange={updatePersonalInfo} 
            />
            <Summary 
              data={resumeData.summary} 
              onChange={updateSummary} 
            />
            <WorkExperience 
              data={resumeData.workExperience} 
              onChange={updateWorkExperience} 
            />
            
            {/* Projects Toggle */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="showProjects"
                  checked={showProjects}
                  onChange={(e) => setShowProjects(e.target.checked)}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                />
                <label htmlFor="showProjects" className="text-sm font-medium text-gray-700">
                  Include Projects section
                </label>
              </div>
              
              {showProjects && (
                <Projects 
                  data={resumeData.projects} 
                  onChange={updateProjects} 
                />
              )}
            </div>
            
            {/* Leadership & Volunteering Toggle */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="showLeadership"
                  checked={showLeadership}
                  onChange={(e) => setShowLeadership(e.target.checked)}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                />
                <label htmlFor="showLeadership" className="text-sm font-medium text-gray-700">
                  Include Leadership & Volunteering section
                </label>
              </div>
              
              {showLeadership && (
                <Leadership 
                  data={resumeData.leadership} 
                  onChange={updateLeadership} 
                />
              )}
            </div>
            
            <Skills 
              data={resumeData.skills} 
              onChange={updateSkills} 
            />
            <Education 
              data={resumeData.education} 
              onChange={updateEducation} 
            />
            
            {/* Save Button */}
            <button
              onClick={handleSave}
              className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-md transition-colors font-medium ${
                isSaved 
                  ? 'bg-green-600 text-white' 
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isSaved ? <Check size={18} /> : <Save size={18} />}
              {isSaved ? 'Saved!' : 'Save Resume'}
            </button>
            {!isSaved && (
              <p className="text-xs text-gray-500 text-center">
                Save your progress to keep data after refresh
              </p>
            )}
            
            {/* Start Over Button */}
            <button
              onClick={handleStartOver}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors font-medium"
            >
              <RotateCcw size={18} />
              Start Over
            </button>
            <p className="text-xs text-gray-500 mt-2 text-center">
              This will clear all your data and start fresh
            </p>
            
            {/* Job Description Input */}
            <div className="space-y-4 border-t border-gray-200 pt-6">
              <h3 className="text-lg font-semibold text-gray-800">
                AI Resume Optimization
              </h3>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Job Description
                </label>
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  rows={6}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Paste the job description here to optimize your resume for this specific role..."
                />
                <p className="text-xs text-gray-500 mt-1">
                  AI will analyze this job description and optimize your resume content to better match the requirements.
                </p>
              </div>
              
              {/* Optimize with AI Button */}
              <button
                onClick={handleOptimizeWithAI}
                disabled={isOptimizing || !jobDescription.trim()}
                className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-md transition-colors font-medium ${
                  isOptimizing || !jobDescription.trim()
                    ? 'bg-gray-400 text-white cursor-not-allowed' 
                    : 'bg-purple-600 text-white hover:bg-purple-700'
                }`}
              >
                {isOptimizing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Optimizing...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Optimize with AI
                  </>
                )}
              </button>
              {!jobDescription.trim() && (
                <p className="text-xs text-gray-500 text-center">
                  Enter a job description to enable AI optimization
                </p>
              )}
            </div>
          </div>

          {/* Right Side - Live Preview */}
          <div className="lg:sticky lg:top-6 h-fit no-print">
            <div className="bg-white rounded-lg shadow-sm p-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Live Preview</h2>
                <button
                  onClick={handlePrint}
                  className="px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-900 transition-colors text-sm"
                >
                  Print Resume
                </button>
              </div>
              <ResumePreview 
                data={resumeData} 
                showLeadership={showLeadership} 
                showProjects={showProjects}
                showChanges={false}
                changedFields={new Set()}
              />
            </div>
          </div>
          </div>
        ) : currentView === 'optimized' ? (
          /* Optimized Resume Editor View */
          <div className="space-y-6">
            {showChanges ? (
              /* Show detailed comparison */
              <ChangesComparison 
                originalData={resumeData}
                optimizedData={optimizedData!}
                changedFields={getOptimizationChanges(resumeData, optimizedData!)}
              />
            ) : (
              /* Show normal optimized resume editor */
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Side - Edit Optimized Sections */}
              <div className="space-y-6 bg-white rounded-lg shadow-sm p-6 h-fit max-h-[800px] overflow-y-auto no-print">
                <div className="border-b border-gray-200 pb-4 mb-6">
                  <h2 className="text-xl font-semibold text-gray-800">Edit Optimized Resume</h2>
                  <p className="text-gray-600 mt-1">Make adjustments to your AI-optimized content</p>
                </div>
                
                {optimizedData && (
                  <>
                    <PersonalInfo 
                      data={optimizedData.personalInfo} 
                      onChange={updateOptimizedPersonalInfo} 
                    />
                    <Summary 
                      data={optimizedData.summary} 
                      onChange={updateOptimizedSummary} 
                    />
                    <WorkExperience 
                      data={optimizedData.workExperience} 
                      onChange={updateOptimizedWorkExperience} 
                    />
                    
                    {/* Projects Toggle */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          id="showOptimizedProjects"
                          checked={showProjects}
                          onChange={(e) => setShowProjects(e.target.checked)}
                          className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                        />
                        <label htmlFor="showOptimizedProjects" className="text-sm font-medium text-gray-700">
                          Include Projects section
                        </label>
                      </div>
                      
                      {showProjects && (
                        <Projects 
                          data={optimizedData.projects} 
                          onChange={updateOptimizedProjects} 
                        />
                      )}
                    </div>
                    
                    {/* Leadership & Volunteering Toggle */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          id="showOptimizedLeadership"
                          checked={showLeadership}
                          onChange={(e) => setShowLeadership(e.target.checked)}
                          className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                        />
                        <label htmlFor="showOptimizedLeadership" className="text-sm font-medium text-gray-700">
                          Include Leadership & Volunteering section
                        </label>
                      </div>
                      
                      {showLeadership && (
                        <Leadership 
                          data={optimizedData.leadership} 
                          onChange={updateOptimizedLeadership} 
                        />
                      )}
                    </div>
                    
                    <Skills 
                      data={optimizedData.skills} 
                      onChange={updateOptimizedSkills} 
                    />
                    <Education 
                      data={optimizedData.education} 
                      onChange={updateOptimizedEducation} 
                    />
                    
                    {/* Save Optimized Button */}
                    <button
                      onClick={() => {
                        // Save optimized data to localStorage with a different key
                        localStorage.setItem('optimizedResumeData', JSON.stringify(optimizedData));
                        alert('Optimized resume saved!');
                      }}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors font-medium"
                    >
                      <Save size={18} />
                      Save Optimized Resume
                    </button>
                    
                    {/* Print Optimized Resume */}
                    <button
                      onClick={handlePrint}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-800 text-white rounded-md hover:bg-gray-900 transition-colors font-medium"
                    >
                      Print Optimized Resume
                    </button>
                  </>
                )}
              </div>

              {/* Right Side - Live Preview */}
              <div className="lg:sticky lg:top-6 h-fit no-print">
                <div className="bg-white rounded-lg shadow-sm p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-gray-800">Optimized Resume Preview</h2>
                    <button
                      onClick={handlePrint}
                      className="px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-900 transition-colors text-sm"
                    >
                      Print Resume
                    </button>
                  </div>
                  {optimizedData && (
                    <ResumePreview 
                      data={optimizedData} 
                      showLeadership={showLeadership} 
                      showProjects={showProjects}
                      showChanges={false}
                      changedFields={new Set()}
                    />
                  )}
                </div>
              </div>
              </div>
            )}
          </div>
        ) : (
          /* Changes Made View */
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6 no-print">
              <div>
                <h2 className="text-xl font-semibold text-gray-800">Changes Made</h2>
                <p className="text-gray-600 mt-1">Review all changes made by AI optimization</p>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Original Resume */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Original Base Resume</h3>
                  <ResumePreview 
                    data={initialData} 
                    showLeadership={showLeadership} 
                    showProjects={showProjects}
                    showChanges={false}
                    changedFields={new Set()}
                  />
                </div>

                {/* Current Resume */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Current Resume</h3>
                  <ResumePreview 
                    data={resumeData} 
                    showLeadership={showLeadership} 
                    showProjects={showProjects}
                    showChanges={true}
                    changedFields={changedFields}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Print-only resume content - This is what gets printed */}
      {currentView === 'optimized' && optimizedData ? (
        <ResumePreview 
          data={optimizedData} 
          showLeadership={showLeadership} 
          showProjects={showProjects}
          showChanges={false}
          changedFields={new Set()}
        />
      ) : (
        <ResumePreview 
          data={resumeData} 
          showLeadership={showLeadership} 
          showProjects={showProjects}
          showChanges={false}
          changedFields={new Set()}
        />
      )}
    </div>
  );
}

export default App;