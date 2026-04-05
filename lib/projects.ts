
export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image?: string;
  lightImage?: string;
  darkBackground?: boolean;
  tags: string[];
  category: 'web' | 'service' | 'network' | 'tools';
  liveUrl?: string;
  githubUrl?: string;
  year: string;
  featured: boolean;
  details?: {
    title: string;
    text: string;
  }[];
}

export const projects: Project[] = [
  {
    id: 'rideks',
    title: 'RideKs',
    description: 'Full mobile ride-hailing app built with React Native and Expo.',
    longDescription: 'Developing a full mobile app prototype similar to Uber. Implementing user authentication, ride requests, driver tracking, and map integration. Using React Native components, Expo Go for rapid testing, and Supabase for backend features. Designing clean UI with reusable components and real-time updates.',
    image: '/logos/rideKS.png',
    darkBackground: true,
    tags: ['React Native', 'Expo Go', 'JavaScript', 'Supabase'],
    category: 'web',
    githubUrl: 'https://github.com/anesapantina',
    year: '2025',
    featured: true,
    details: [
      {
        title: 'Core Features',
        text: 'User authentication, ride requests, real-time driver tracking, and interactive map integration for a seamless ride-hailing experience.',
      },
      {
        title: 'Technical Approach',
        text: 'Built with React Native and Expo Go for cross-platform development, Supabase for backend services, and reusable components with real-time updates.',
      },
    ],
  },
  {
    id: 'cardiology-management',
    title: 'Cardiology Department Management System',
    description: 'Data management system for the cardiology department at QKUK hospital.',
    longDescription: 'Developed a data management system for the cardiology department at QKUK hospital to digitize and replace current Excel-based workflows. Collaborated with healthcare professionals to understand clinical and administrative requirements. Implemented patient data handling features such as appointment tracking, patient records, and diagnostics history.',
    image: '/logos/QKUK.jpg',
    tags: ['Healthcare', 'Data Management', 'Digital Transformation'],
    category: 'service',
    year: '2025',
    featured: true,
    details: [
      {
        title: 'Problem Solved',
        text: 'Replaced manual Excel-based workflows with a digital system, improving efficiency and reducing errors in patient data management.',
      },
      {
        title: 'Key Features',
        text: 'Appointment tracking, patient records management, diagnostics history, and collaboration tools designed with input from healthcare professionals.',
      },
    ],
  },
  {
    id: 'returned-products',
    title: 'Returned Products Management System',
    description: 'Desktop application to manage and track returned products efficiently.',
    longDescription: 'Developed a desktop application to manage and track returned products efficiently using C# and Windows Forms. Implemented CRUD operations to handle product return entries, updates, deletions, and database synchronization. Established a connection to SQL Server for robust and scalable data storage, enabling efficient querying and data management.',
    tags: ['C#', 'WinForms', 'SQL Server', '.NET Framework'],
    category: 'tools',
    githubUrl: 'https://github.com/anesapantina',
    year: '2024',
    featured: false,
    details: [
      {
        title: 'Desktop Application',
        text: 'Built with C# and Windows Forms for a native desktop experience with intuitive UI for managing product returns.',
      },
      {
        title: 'Database Integration',
        text: 'Connected to SQL Server for robust data storage with full CRUD operations and efficient querying capabilities.',
      },
    ],
  },
];

export const getFeaturedProjects = () => projects.filter((p) => p.featured);
export const getProjectById = (id: string) => projects.find((p) => p.id === id);
