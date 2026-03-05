export const personalInfo = {
  fullName: 'Sunny Gajanan Bhatkar',
  displayName: 'Sunny Bhatkar',
  title: 'Information Technology Student',
  shortIntro: 'Ambitious and passionate IT student with a strong foundation in programming and web development. Skilled in Java, C, SQL, and front-end technologies. Quick learner who enjoys sports, traveling, and creative projects.',
  email: 'sunnybhatkar@gmail.com',
  phone: '+91 8847732425',
  whatsapp: '918847732425',
  whatsappLink: 'https://wa.me/918847732425',
  linkedin: 'https://www.linkedin.com/in/sunny-bhatkar-3aaa4a259',
  github: 'https://github.com/Sunny822004',
  instagram: 'https://www.instagram.com/sunny_bhatkar_08',
  location: 'Amravati, Maharashtra, India',
  college: {
    name: 'Sipna College of Engineering & Technology',
    degree: 'BE (Information Technology)',
    years: '2022 - 2026',
    website: 'https://www.sipnaengg.ac.in/',
  },
  board: 'Maharashtra State Board of Secondary and Higher Secondary Education',
};

export const aboutInfo = {
  summary: 'Ambitious and passionate IT student with a strong foundation in programming and web development. Skilled in Java, C, SQL, and front-end technologies, with a focus on creating innovative and efficient solutions. A quick learner who enjoys writing, sports, and continuously exploring new challenges to grow both personally and professionally.',
  personalDetails: {
    name: 'Sunny Gajanan Bhatkar',
    location: 'Amravati, Maharashtra, India',
    degree: 'BE Information Technology',
    college: 'Sipna College of Engineering & Technology',
  },
  softSkills: [
    'Communication',
    'Leadership',
    'Teamwork',
    'Decision Making',
    'Time Management',
    'Adaptability',
  ],
  hobbies: [
    'Cricket',
    'Basketball',
    'Volleyball',
    'Outdoor games',
    'Traveling/exploring',
    'Reading',
    'Creative activities',
  ],
  achievements: [
    'Presented converted electric bicycle at DIPEX-2023 — Certificate of Appreciation',
    'Kridayan 2023 Basketball Champion — 1st Place',
    'Kridayan 2025 Volleyball Runner-up',
    'IT Department won Kridayan Trophy 2025 — First time in 8 years',
  ],
};

export const educationData = [
  {
    id: 'be',
    level: 'Bachelor of Engineering',
    field: 'Information Technology',
    institution: 'Sipna College of Engineering & Technology',
    board: 'Sant Gadge Baba Amravati University',
    year: '2022 - 2026',
    percentage: null,
    location: 'Amravati, Maharashtra',
    website: 'https://www.sipnaengg.ac.in/',
    achievement: 'Pursuing degree with focus on web development and programming',
    icon: 'GraduationCap',
  },
  {
    id: 'hsc',
    level: 'Higher Secondary Certificate (HSC)',
    field: 'Science',
    institution: 'Maharashtra State Board',
    board: 'Maharashtra State Board',
    year: '2021 - 2022',
    percentage: 67.5,
    location: 'Maharashtra',
    website: 'https://mahahsscboard.in/',
    achievement: 'Completed higher secondary education with Science stream',
    icon: 'School',
  },
  {
    id: 'ssc',
    level: 'Secondary School Certificate (SSC)',
    field: 'General',
    institution: 'Maharashtra State Board',
    board: 'Maharashtra State Board',
    year: '2019 - 2020',
    percentage: 81.6,
    location: 'Maharashtra',
    website: 'https://mahahsscboard.in/',
    achievement: 'Scored 81.6% in secondary school examination',
    icon: 'Award',
  },
];

export const academicSummary = {
  ssc: { percentage: 81.6, year: '2019-2020' },
  hsc: { percentage: 67.5, year: '2021-2022' },
  be: { status: 'Pursuing', year: '2022-2026' },
};

export const skillsData = {
  technical: [
    { name: 'C', level: 85, category: 'Programming' },
    { name: 'Java', level: 80, category: 'Programming' },
    { name: 'HTML', level: 90, category: 'Frontend' },
    { name: 'CSS', level: 85, category: 'Frontend' },
    { name: 'JavaScript', level: 75, category: 'Frontend' },
    { name: 'MySQL', level: 70, category: 'Database' },
  ],
  soft: [
    { name: 'Leadership', level: 90 },
    { name: 'Decision Making', level: 85 },
    { name: 'English Fluency', level: 80 },
    { name: 'Teamwork', level: 88 },
    { name: 'Communication', level: 85 },
    { name: 'Time Management', level: 75 },
  ],
};

export const projectsData = [
  {
    id: 'electric-bicycle',
    title: 'Electric Bicycle — Bicycle to Electric Conversion',
    description: 'Converted a standard bicycle into an electric bicycle presented at DIPEX 2023 state-level exhibition.',
    longDescription: 'A complete conversion project that transformed a regular bicycle into an electric vehicle capable of reaching speeds up to 25 km/h with a range of approximately 30 km on a single charge. The project was showcased at DIPEX 2023, a state-level exhibition, where it received a Certificate of Appreciation.',
    technologies: ['Electrical Engineering', 'Battery Management', 'Motor Control', 'Circuit Design'],
    features: [
      '36V 250W BLDC hub motor integration',
      '36V 7.5Ah Li-ion removable battery pack',
      'Throttle with key switch for safety',
      'Speed control and monitoring system',
      'Charge time: approximately 2 hours',
      'Range: approximately 30 km',
      'Top speed: 25 km/h',
    ],
    liveDemo: null,
    github: null,
    image: '/images/gallery/dipex/project-closeup.jpg',
    category: 'Hardware Project',
    caseStudy: {
      overview: 'This project involved converting a standard bicycle into an electric bicycle by integrating a BLDC hub motor, battery pack, and control systems. The project was developed for DIPEX 2023, a state-level exhibition organized by ABVP.',
      problemStatement: 'The goal was to create an affordable and eco-friendly electric mobility solution that could be easily retrofitted to existing bicycles, making electric transportation accessible to more people.',
      approach: 'We designed a modular system that could be installed on most standard bicycles without major modifications. The system includes a 250W hub motor, a removable Li-ion battery pack, and a simple throttle control.',
      technicalSpecs: [
        'Motor: 36V 250W BLDC hub motor',
        'Battery: 36V 7.5Ah Li-ion removable battery',
        'Controller: 36V motor controller',
        'Throttle: Twist grip with integrated key switch',
        'Speed: Up to 25 km/h',
        'Range: Approximately 30 km',
        'Charge Time: Approximately 2 hours',
      ],
      role: 'Electrical integration and demo setup. Worked on wiring, component installation, and ensuring safe operation of the system.',
      lessonsLearned: 'Learned about electrical systems, battery management, motor control, and the importance of safety in electric vehicle design. Also gained experience in presenting technical projects to a diverse audience.',
    },
  },
  {
    id: 'simon-says',
    title: 'Simon Says Game',
    description: 'An interactive memory game where players replicate sequences of colors and sounds, enhancing cognitive skills.',
    longDescription: 'Developed an interactive memory game where players replicate sequences of colors and sounds, enhancing cognitive skills. The game demonstrates proficiency in DOM manipulation, event handling, and game logic implementation.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Color and sound sequence memory game',
      'Progressive difficulty levels',
      'Score tracking',
      'Responsive design',
      'Interactive UI with animations',
    ],
    liveDemo: 'https://sunny822004.github.io/Simon-say-game/',
    github: 'https://github.com/Sunny822004/Simon-say-game',
    image: '/images/projects/simon-says-screenshot.png',
    screenshots: [
      '/images/projects/simon-says-screenshot.png',
    ],
    category: 'Web Game',
  },
];

export const achievementsData = [
  {
    id: 'dipex-2023',
    title: 'DIPEX 2023 — State Level Exhibition',
    subtitle: 'Electric Bicycle Project',
    description: 'Presented a converted electric bicycle at DIPEX 2023 (state-level exhibition) — Certificate of Appreciation awarded.',
    fullDescription: 'In 2023, our team from Sipna College of Engineering & Technology presented an Electric Bicycle conversion project at DIPEX, a prestigious state-level exhibition organized by ABVP. The project involved converting a standard bicycle into an electric vehicle capable of reaching speeds up to 25 km/h with a range of approximately 30 km. Our efforts were recognized with a Certificate of Appreciation.',
    quickFacts: [
      { label: 'Event', value: 'DIPEX-2023' },
      { label: 'Project', value: 'Electric Bicycle' },
      { label: 'Role', value: 'Electrical integration & demo setup' },
      { label: 'Result', value: 'Certificate of Appreciation' },
      { label: 'Specs', value: '25 km/h, charge ~2 hr, range ~30 km' },
    ],
    year: '2023',
    image: '/images/gallery/dipex/team-certificates.jpg',
    certificate: '/images/certificates/dipex-2023.jpg',
    category: 'Technical Achievement',
  },
  {
    id: 'kridayan-basketball-2023',
    title: 'Kridayan 2023 — Basketball Champion',
    subtitle: "Men's Basketball — 1st Place",
    description: 'Led the basketball team to victory at Kridayan 2023, the annual sports festival of Sipna College.',
    fullDescription: 'In 2023, I participated in Kridayan, the annual sports festival organized by Sipna College of Engineering & Technology. Our basketball team competed against multiple college teams and secured 1st place in the men\'s basketball competition, demonstrating teamwork, discipline, and competitive spirit.',
    quickFacts: [
      { label: 'Event', value: 'Kridayan 2023' },
      { label: 'Sport', value: 'Basketball' },
      { label: 'Position', value: "Men's Team" },
      { label: 'Result', value: '1st Place (Winner)' },
      { label: 'Organizer', value: 'Sipna College of Engineering & Technology' },
    ],
    year: '2023',
    image: '/images/gallery/kridayan/basketball-team.jpg',
    certificate: '/images/certificates/kridayan-basketball-2023.jpg',
    category: 'Sports Achievement',
  },
  {
    id: 'kridayan-volleyball-2025',
    title: 'Kridayan 2025 — Volleyball Runner-up',
    subtitle: "Men's Volleyball — 2nd Place",
    description: 'Played a crucial role in the volleyball team that secured runner-up position at Kridayan 2025.',
    fullDescription: 'In 2025, I was part of the volleyball team that achieved runner-up position at Kridayan. Beyond playing, I contributed by supporting and guiding the team, which helped us reach the finals. This year was also special as the IT Department won the overall Kridayan trophy for the first time in 8 years.',
    quickFacts: [
      { label: 'Event', value: 'Kridayan 2025' },
      { label: 'Sport', value: 'Volleyball' },
      { label: 'Position', value: "Men's Team" },
      { label: 'Result', value: 'Runner-up (2nd Place)' },
      { label: 'Contribution', value: 'Playing, supporting & guiding' },
    ],
    year: '2025',
    image: '/images/gallery/vollyball.jpeg',
    certificate: '/images/certificates/kridayan-volleyball-2025.jpg',
    category: 'Sports Achievement',
  },
];

export const certificatesData = [
  {
    id: 'aws-community-builder',
    title: 'AWS Community Builder',
    issuer: 'Amazon Web Services (AWS)',
    description: 'Recognized as an AWS Community Builder for contributions to the AWS community and cloud computing knowledge sharing',
    year: '2025',
    image: '/images/certificates/aws-community-builder.jpg',
    category: 'Cloud Computing',
  },
  {
    id: 'java-oop',
    title: 'Java OOP Certification',
    issuer: 'Great Learning',
    description: 'Certification in Object-Oriented Programming with Java',
    year: '2024',
    image: '/images/certificates/java-oop.jpg',
    category: 'Programming',
  },
  {
    id: 'dipex-2023',
    title: 'Certificate of Appreciation — DIPEX 2023',
    issuer: 'DIPEX (ABVP)',
    description: 'State Level Exhibition for Electric Bicycle Project',
    year: '2023',
    image: '/images/certificates/dipex-2023.jpg',
    category: 'Technical',
  },
  {
    id: 'kridayan-basketball-2023',
    title: 'Kridayan 2023 — Basketball Winner',
    issuer: 'Sipna College of Engineering & Technology',
    description: "1st Place in Men's Basketball Competition",
    year: '2023',
    image: '/images/certificates/kridayan-basketball-2023.jpg',
    category: 'Sports',
  },
  {
    id: 'kridayan-volleyball-2025',
    title: 'Kridayan 2025 — Volleyball Runner-up',
    issuer: 'Sipna College of Engineering & Technology',
    description: "2nd Place in Men's Volleyball Competition",
    year: '2025',
    image: '/images/certificates/kridayan-volleyball-2025.jpg',
    category: 'Sports',
  },
  {
    id: 'flutter-workshop',
    title: 'Flutter Workshop Participation',
    issuer: 'Sipna College of Engineering & Technology',
    description: '2-day Workshop on Flutter Development',
    year: '2024',
    image: '/images/certificates/flutter-workshop.jpg',
    category: 'Technical',
  },
];

export const galleryData = [
  // DIPEX 2023
  { id: 1, src: '/images/gallery/dipex/team-certificates.jpg', category: 'Projects', caption: 'DIPEX 2023 — Team with Certificates and Electric Bicycle' },
  { id: 2, src: '/images/gallery/dipex/team-bicycle.jpg', category: 'Projects', caption: 'Team photo at DIPEX 2023 with our converted electric bicycle' },
  { id: 4, src: '/images/gallery/dipex/team-display.jpg', category: 'Projects', caption: 'Project team at DIPEX exhibition stall' },
  { id: 5, src: '/images/gallery/dipex/team-full.jpg', category: 'Projects', caption: 'Full team with certificates at DIPEX 2023' },
  { id: 6, src: '/images/gallery/dipex/bicycle-side.jpg', category: 'Projects', caption: 'Electric bicycle side view with battery pack' },
  
  // Kridayan
  { id: 7, src: '/images/gallery/kridayan/basketball-team.jpg', category: 'Sports', caption: 'Kridayan 2023 Basketball Champions — Team photo with certificates' },
  { id: 8, src: '/images/gallery/kridayan/it-department-trophy.jpg', category: 'Sports', caption: 'IT Department wins Kridayan Trophy 2025 — First time in 8 years!' },
  { id: 9, src: '/images/gallery/kridayan/sunny-with-trophy.jpg', category: 'Sports', caption: 'With the Kridayan Trophy — A historic win for IT Department' },
  { id: 10, src: '/images/gallery/kridayan/sunny-with-girl-trophies.jpg', category: 'Sports', caption: 'Celebrating our volleyball achievement at Kridayan 2025' },
  { id: 34, src: '/images/gallery/vollyball.jpeg', category: 'Sports', caption: 'Kridayan 2025 Volleyball Team — Runner-up' },
  
  // Travel
  { id: 11, src: '/images/gallery/travel/dam-friends.jpg', category: 'Travel', caption: 'Adventure with friends at the dam' },
  { id: 12, src: '/images/gallery/travel/mountain-friends.jpg', category: 'Travel', caption: 'Mountain trekking with college friends' },
  { id: 13, src: '/images/gallery/travel/waterfall-friends.jpg', category: 'Travel', caption: 'Waterfall exploration during monsoon' },
  { id: 14, src: '/images/gallery/travel/beach-friends.jpg', category: 'Travel', caption: 'Beach trip with friends' },
  { id: 15, src: '/images/gallery/travel/temple-friends.jpg', category: 'Travel', caption: 'Temple visit with friends' },
  
  // College
  { id: 16, src: '/images/gallery/college/family-event.jpg', category: 'College', caption: 'Family celebration event' },
  { id: 17, src: '/images/gallery/college/sunny-suit.jpg', category: 'College', caption: 'At a formal college event' },
  { id: 18, src: '/images/gallery/college/family-group.jpg', category: 'College', caption: 'Family group photo at celebration' },
  { id: 19, src: '/images/gallery/college/kridayan-trophies.jpg', category: 'College', caption: 'Kridayan celebration with all trophies' },
  { id: 20, src: '/images/gallery/college/ganesh-utsav.jpg', category: 'College', caption: 'Ganesh Utsav celebration at college' },
  { id: 21, src: '/images/gallery/college/classroom-group.jpg', category: 'College', caption: 'Classroom group photo' },
  { id: 22, src: '/images/gallery/college/nss-event.jpg', category: 'College', caption: 'NSS event at college' },
  { id: 23, src: '/images/gallery/college/team-gadgets.jpg', category: 'College', caption: 'Team with prizes at college event' },
  
  // Personal
  { id: 24, src: '/images/gallery/personal/birthday-celebration.jpg', category: 'Personal', caption: 'Birthday celebration with loved ones' },
  { id: 25, src: '/images/gallery/personal/friends-celebration.jpg', category: 'Personal', caption: 'Celebration with friends' },
  { id: 26, src: '/images/gallery/personal/night-out.jpg', category: 'Personal', caption: 'Night out in the city' },
  { id: 27, src: '/images/gallery/personal/selfie-collage.jpg', category: 'Personal', caption: 'Fun moments with friends' },
  
  // Legacy images
  { id: 28, src: '/images/gallery/festival-1.jpg', category: 'Personal', caption: 'Festival celebration' },
  { id: 29, src: '/images/gallery/festival-2.jpg', category: 'Personal', caption: 'Traditional attire' },
  { id: 30, src: '/images/gallery/beach-view.jpg', category: 'Travel', caption: 'Beach exploration' },
  { id: 31, src: '/images/gallery/hill-view.jpg', category: 'Travel', caption: 'Hill station visit' },
  { id: 32, src: '/images/gallery/traditional-1.jpg', category: 'Personal', caption: 'Cultural event' },
  { id: 33, src: '/images/gallery/college-group-1.jpg', category: 'College', caption: 'College event with friends' },
];

export const experienceData = [
  {
    id: 'sks-audit',
    title: 'Group Leader — Automobile Audit',
    company: 'SKS Audit Company',
    duration: 'Present',
    description: 'Leading audit teams and conducting on-site quality & process audits for automobile companies like Hero, Honda, Yamaha, and Tata.',
    responsibilities: [
      'Lead audit teams for quality assessments',
      'Conduct on-site process audits',
      'Work with major automobile manufacturers',
      'Ensure compliance with quality standards',
    ],
  },
];

export const blogPosts = [
  {
    id: 1,
    title: 'How I Built the Simon Says Game',
    excerpt: 'A step-by-step guide to building an interactive memory game using HTML, CSS, and JavaScript. Learn about DOM manipulation and game logic.',
    content: `
      <h2>Introduction</h2>
      <p>The Simon Says game is a classic memory game that challenges players to remember and replicate sequences of colors and sounds. In this blog post, I'll walk you through how I built this game using pure HTML, CSS, and JavaScript.</p>
      
      <h2>Game Logic</h2>
      <p>The core concept is simple: the game generates a random sequence of colors, and the player must repeat that sequence correctly. With each successful round, the sequence gets longer and more challenging.</p>
      
      <h2>Key Features</h2>
      <ul>
        <li>Random sequence generation</li>
        <li>Visual and audio feedback</li>
        <li>Score tracking</li>
        <li>Progressive difficulty</li>
        <li>Responsive design</li>
      </ul>
      
      <h2>Technologies Used</h2>
      <p>I used HTML for the structure, CSS for styling and animations, and JavaScript for the game logic and interactivity.</p>
      
      <h2>Conclusion</h2>
      <p>Building this game was a great learning experience that helped me understand DOM manipulation, event handling, and game state management in JavaScript.</p>
    `,
    date: '2024-01-15',
    category: 'Web Development',
    readTime: '5 min read',
    image: '/images/projects/simon-says.jpg',
  },
];

export const githubUsername = 'Sunny822004';

// Admin credentials
export const adminCredentials = {
  email: 'sunnygbhatkar@gmail.com',
  password: 'Sunny@321',
};
