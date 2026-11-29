export interface CampusData {
  slug: string;
  name: string;
  shortName: string;
  campusTitle: string;
  type: 'secondary' | 'primary';
  tagline: string;
  address: string;
  city: string;
  state: string;
  email: string;
  phone: string;
  whatsapp: string;
  heroImage: string;
  leadershipTitle: string;
  leadershipName: string;
  leadershipSubtitle: string;
  leadershipAddress: string;
  curriculumSummary: string;
  curriculumStages: string[];
  features: { title: string; desc: string; icon: string }[];
  badges: string[];
  facilityHighlights: string[];
  classOptions: string[];
}

export const CAMPUSES: Record<string, CampusData> = {
  'onike-secondary': {
    slug: 'onike-secondary',
    name: 'Mountain Top Secondary School',
    shortName: 'Onike Secondary',
    campusTitle: 'Onike, Yaba (Flagship Secondary)',
    type: 'secondary',
    tagline: 'Raising an army of valiant Christian scholars equipped for global leadership and excellence.',
    address: '2, Olanrewaju Adeniyi Close, Onike, Yaba',
    city: 'Yaba',
    state: 'Lagos State',
    email: 'mountaintopiwaya@gmail.com',
    phone: '+234 (0) 800 000 0001',
    whatsapp: '+234 (0) 800 000 0001',
    heroImage: 'https://res.cloudinary.com/dzt3imk5w/image/upload/v1778089560/imgi_19_655211024_18082785305364612_6761735849518066849_n_xd77bt.jpg',
    leadershipTitle: 'Principal',
    leadershipName: 'The Principal',
    leadershipSubtitle: 'B.Sc. Ed, M.Ed, TRCN Certified',
    leadershipAddress: 'Welcome to Mountain Top Secondary School, Onike Yaba. Here, we nurture spiritual discernment, moral rectitude, and undeniable academic prowess. Our students are taught to lead with conviction, excel in national and international examinations, and carry the fire of godly wisdom into every sphere of life.',
    curriculumSummary: 'Comprehensive Upper Basic (JSS 1-3) and Senior Secondary (SSS 1-3) tracks spanning Sciences, Technology, Humanities, and Business Studies, fully certified for State, NECO, and WASSCE examinations.',
    curriculumStages: [
      'Upper Basic Education (JSS 1 - JSS 3)',
      'Senior Secondary Sciences & Mathematics (SSS 1 - SSS 3)',
      'Senior Secondary Technology & ICT Track',
      'Senior Secondary Humanities & Arts',
      'Senior Secondary Business Studies',
    ],
    features: [
      {
        title: 'Cisco Networking Academy',
        desc: 'Certified IT infrastructure offering recognized networking and digital skills.',
        icon: 'Cpu',
      },
      {
        title: 'ACSI Certified Christian Education',
        desc: 'Globally benchmarked faith-based character and discipleship curriculum.',
        icon: 'BookOpen',
      },
      {
        title: 'Proven WAEC & JAMB Distinction',
        desc: 'Consistent 100% pass rates and scholars scoring 300+ in national university entrance.',
        icon: 'Award',
      },
      {
        title: 'Holistic Co-Curricular Track',
        desc: 'STEM Club, Press Club, Literary & Debating, Boys Scout, Red Cross, Taekwando, Music, and Green Fingers.',
        icon: 'Sparkles',
      },
    ],
    badges: ['Cisco Networking Academy', 'ACSI Member School', 'WAEC & NECO Approved Center'],
    facilityHighlights: [
      'Modern Science Laboratories (Physics, Chemistry, Biology)',
      'Digital ICT Suite & Coding Lab',
      'Extensive Library & E-Learning Center',
      'Multipurpose Assembly & Chapel Hall',
      'Standard Sports Court & Recreation Arena',
    ],
    classOptions: [
      'JSS 1 (Junior Secondary 1)',
      'JSS 2 (Junior Secondary 2)',
      'JSS 3 (Junior Secondary 3)',
      'SSS 1 Science (Senior Secondary 1)',
      'SSS 1 Commercial (Senior Secondary 1)',
      'SSS 1 Arts (Senior Secondary 1)',
      'SSS 2 Science',
      'SSS 2 Commercial',
      'SSS 2 Arts',
    ],
  },

  'prayer-city': {
    slug: 'prayer-city',
    name: 'Mountain Top Nursery & Primary School',
    shortName: 'Prayer City Nursery & Primary',
    campusTitle: 'Prayer City, Ibafo (Nursery & Primary)',
    type: 'primary',
    tagline: 'Serene spiritual sanctuary and foundational learning along the Lagos-Ibadan corridor.',
    address: 'Kilometer 12, Lagos-Ibadan Expressway, Ibafo',
    city: 'Ibafo',
    state: 'Ogun State',
    email: 'prayercity@mountaintopschools.org',
    phone: '07031348090, 07012638125',
    whatsapp: '07031348090',
    heroImage: 'https://res.cloudinary.com/dzt3imk5w/image/upload/v1779699881/ChatGPT_Image_May_25_2026_12_29_14_AM_ruhvv5.png',
    leadershipTitle: 'Headmistress',
    leadershipName: 'The Headmistress',
    leadershipSubtitle: 'Early Childhood & Primary Educator',
    leadershipAddress: 'At Mountain Top Nursery and Primary School, Prayer City, we cherish the formative years of every child. We combine Christian character formation with foundational learning in a serene, focused environment along the Lagos-Ibadan corridor.',
    curriculumSummary: 'Blended Montessori and Early Years Foundation Stage (EYFS) for Nursery classes, followed by a robust British-Nigerian Primary Curriculum preparing pupils for national common entrance examinations.',
    curriculumStages: [
      'Creche & Infant Daycare',
      'Nursery 1 & 2',
      'Lower Basic / Primary 1 - 3',
      'Upper Basic / Primary 4 - 6',
    ],
    features: [
      {
        title: 'Spiritual Mentorship & Character',
        desc: 'Daily fellowship, morning devotionals, and pastoral care guiding young learners.',
        icon: 'HeartHandshake',
      },
      {
        title: 'Jolly Phonics & Reading',
        desc: 'Proven synthetic phonics foundation ensuring fluent, expressive reading early.',
        icon: 'BookOpen',
      },
      {
        title: 'Serene & Safe Environment',
        desc: 'Expansive, peaceful campus grounds free from city congestion with dedicated security.',
        icon: 'ShieldCheck',
      },
      {
        title: 'Sports & Creative Activities',
        desc: 'Physical education, playground recreation, and hands-on creative crafts.',
        icon: 'Trophy',
      },
    ],
    badges: ['ACSI Member School', 'Montessori & EYFS Aligned', 'State Approved Center'],
    facilityHighlights: [
      'Child-Friendly Classrooms & Learning Corners',
      'Secure Outdoor Playground with Soft Turf',
      'Campus Health Clinic & First Aid Facility',
      'Spacious Green Fields & Play Area',
      'Assembly Hall & Worship Space',
    ],
    classOptions: [
      'Creche',
      'Playgroup',
      'Nursery 1',
      'Nursery 2',
      'Basic 1 (Primary 1)',
      'Basic 2 (Primary 2)',
      'Basic 3 (Primary 3)',
      'Basic 4 (Primary 4)',
      'Basic 5 (Primary 5)',
      'Basic 6 (Primary 6)',
    ],
  },

  'yaba-primary': {
    slug: 'yaba-primary',
    name: 'Mountain Top Nursery & Primary School',
    shortName: 'Akoka Nursery & Primary',
    campusTitle: 'Akoka, Yaba (Nursery & Primary)',
    type: 'primary',
    tagline: 'Laying a solid, godly and academic foundation in the formative early years.',
    address: '97/99, St. Finbarrs Road, Akoka, Lagos State',
    city: 'Akoka, Yaba',
    state: 'Lagos State',
    email: 'primary.yaba@mountaintopschools.org',
    phone: '08182610827, 07084474052',
    whatsapp: '08182610827',
    heroImage: 'https://res.cloudinary.com/dzt3imk5w/image/upload/v1778089551/imgi_28_649859305_17975274029843285_1120475462290342372_n_tqy4a5.jpg',
    leadershipTitle: 'Headmistress',
    leadershipName: 'The Headmistress',
    leadershipSubtitle: 'Early Childhood Education Specialist',
    leadershipAddress: 'At Mountain Top Nursery and Primary School, we cherish the formative years of every child. We combine the warmth of Christian love with rigorous early foundational learning—from Jolly Phonics and early STEM to handwriting and character training. Every child is guided to discover their God-given potential in a safe, vibrant environment.',
    curriculumSummary: 'Blended Montessori and Early Years Foundation Stage (EYFS) for Nursery classes, followed by a robust British-Nigerian Primary Curriculum preparing pupils for national common entrance examinations.',
    curriculumStages: [
      'Creche & Infant Daycare (3 Months - 18 Months)',
      'Playgroup & Toddler Class (18 Months - 3 Years)',
      'Nursery 1 & 2 (Ages 3 - 5 Years)',
      'Lower Basic / Primary 1 - 3 (Ages 5 - 8 Years)',
      'Upper Basic / Primary 4 - 6 (Ages 8 - 11 Years)',
    ],
    features: [
      {
        title: 'Jolly Phonics & Early Reading',
        desc: 'Proven synthetic phonics framework enabling children to read fluently by age 4.',
        icon: 'BookOpen',
      },
      {
        title: 'STEAM for Young Minds',
        desc: 'Interactive math manipulatives, science curiosity corners, and creative arts.',
        icon: 'Sparkles',
      },
      {
        title: 'Safe, Nurturing Playground',
        desc: 'Secure outdoor equipment designed for motor skills, social play, and child safety.',
        icon: 'Smile',
      },
      {
        title: 'Common Entrance Track Record',
        desc: 'Consistent placements into top federal and mission secondary colleges nationwide.',
        icon: 'Award',
      },
    ],
    badges: ['ACSI Member School', 'Montessori & EYFS Aligned', 'Early Years Accredited'],
    facilityHighlights: [
      'Child-Safe Colorful Classrooms with Learning Corners',
      'Secure Outdoor Playground with Soft Turf',
      'Children’s Discovery Library & Phonics Corner',
      'Dedicated Primary Sickbay with Certified Nurse',
      'After-School Care & Homework Coaching Space',
    ],
    classOptions: [
      'Creche (Infant Care)',
      'Playgroup / Toddler',
      'Nursery 1',
      'Nursery 2',
      'Basic 1 (Primary 1)',
      'Basic 2 (Primary 2)',
      'Basic 3 (Primary 3)',
      'Basic 4 (Primary 4)',
      'Basic 5 (Primary 5)',
      'Basic 6 (Primary 6)',
    ],
  },
};

export const ALL_CAMPUSES = Object.values(CAMPUSES);
