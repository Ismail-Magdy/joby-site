// Centralized mockup data — single source of truth for all
// screenshot paths, captions, and feature copy.

export type MockupItem = {
  /** Public asset path */
  src: string
  /** Accessible alt text */
  alt: string
  /** Short caption displayed in the Live Showcase */
  caption: string
  /** Brief one-line description for the active showcase spotlight */
  detail?: string
}

//  Common Screens

export const COMMON_SCREENS: MockupItem[] = [
  {
    src: '/assets/common/splash.jpeg',
    alt: 'Joby splash screen',
    caption: 'Welcome to JOBY',
    detail: 'Fast, Clean Launch Into Your Career Hub',
  },
  {
    src: '/assets/common/on_boarding.jpeg',
    alt: 'Joby onboarding screen',
    caption: 'Smart Onboarding',
    detail: 'Get Started in Seconds as Talent or a Hiring Company',
  },
  {
    src: '/assets/common/login.jpeg',
    alt: 'Joby login screen',
    caption: 'Sign In',
    detail: 'Secure authentication synced across your devices',
  },
  {
    src: '/assets/common/sign_up.jpeg',
    alt: 'Joby sign up screen',
    caption: 'Create Account',
    detail: 'Join JOBY and Build Your Structured Profile',
  },
  {
    src: '/assets/common/reset-password.jpeg',
    alt: 'Joby reset password screen',
    caption: 'Password Recovery',
    detail: 'Quick and Guided Password Reset Flow',
  },
  {
    src: '/assets/common/off_line.jpeg',
    alt: 'Joby offline mode screen',
    caption: 'Friendly Offline Mode',
    detail: 'Graceful Handling When Your Connection Drops',
  },
  {
    src: '/assets/common/feed-back.jpeg',
    alt: 'Joby feedback screen',
    caption: 'Share Feedback',
    detail: 'Send Ideas and Bug Reports Directly to The Team',
  },
  {
    src: '/assets/common/feed-back-two.jpeg',
    alt: 'Joby feedback confirmation',
    caption: 'Feedback Sent',
    detail: 'Instant Confirmation When Your Feedback Arrives',
  },
  {
    src: '/assets/common/about-us-one.jpeg',
    alt: 'Joby about us overview',
    caption: 'About JOBY',
    detail: 'Our Mission to Make MENA Hiring Rewarding',
  },
  {
    src: '/assets/common/about-us-two.jpeg',
    alt: 'Joby about team',
    caption: 'How JOBY Works',
    detail: 'Built For Both Ambitious Talent and Modern Teams',
  },
  {
    src: '/assets/common/about-us-three.jpeg',
    alt: 'Joby about vision',
    caption: 'Our Vision',
    detail: 'Turning Job Hunting into Measurable Momentum',
  },
  {
    src: '/assets/common/log_out.jpeg',
    alt: 'Joby logout confirmation',
    caption: 'Sign Out Prompt',
    detail: 'Clean Confirmation Before Ending Your Session',
  },
  {
    src: '/assets/common/exit_app.jpeg',
    alt: 'Joby exit app prompt',
    caption: 'Exit Confirmation',
    detail: 'Prevents Accidental Exits Mid Session',
  },
  {
    src: '/assets/common/exit-app-two.jpeg',
    alt: 'Joby exit app alternate',
    caption: 'Quick Exit Dialog',
    detail: 'Stay or Leave with a Single Tap',
  },
]

//  User / Job Seeker Screens

export const USER_SCREENS: MockupItem[] = [
  {
    src: '/assets/users/profile-one.jpeg',
    alt: 'Complete job seeker profile',
    caption: 'Smart Talent Profile',
    detail: 'Structured Role, Experience Level, Crowns, And CV In One View',
  },
  {
    src: '/assets/users/profile-two.jpeg',
    alt: 'Job seeker profile details',
    caption: 'Profile Highlights',
    detail: 'Showcase Your Skills, Links, And Readiness At A Glance',
  },
  {
    src: '/assets/users/game-screen-one.jpeg',
    alt: 'Daily Mini Games Hub',
    caption: 'Daily Mini Games Hub',
    detail: 'Four Mini Games That Reset Daily At 12:00 AM',
  },
  {
    src: '/assets/users/game-screen-two.jpeg',
    alt: 'Mini games progress and rewards',
    caption: 'Make Progress',
    detail: 'Play On Any Device With Supabase Backed Daily Streaks',
  },
  {
    src: '/assets/users/game-one.jpeg',
    alt: 'Daily mini game one',
    caption: 'Mini Game Challenge 1',
    detail: 'Quick Daily Brainteaser To Earn Points',
  },
  {
    src: '/assets/users/game-two.jpeg',
    alt: 'Daily mini game two',
    caption: 'Mini Game Challenge 2',
    detail: 'Interactive Puzzle Built For Fast Daily Wins',
  },
  {
    src: '/assets/users/game-three.jpeg',
    alt: 'Daily mini game three',
    caption: 'Mini Game Challenge 3',
    detail: 'Keep Your Streak Alive And Stack Bonus Points',
  },
  {
    src: '/assets/users/game-four.jpeg',
    alt: 'Daily mini game four',
    caption: 'Mini Game Challenge 4',
    detail: 'Complete All 4 Daily Games To Maximize Rewards',
  },
  {
    src: '/assets/users/store-one.jpeg',
    alt: 'JOBY Rewards Store',
    caption: 'Rewards Store',
    detail: 'Spend Points On Profile Crowns And Pixel Pets',
  },
  {
    src: '/assets/users/store-two.jpeg',
    alt: 'Profile Crowns in Rewards Store',
    caption: 'Profile Crowns',
    detail: 'Mint Crowns (100 Points = 1 Crown) To Rank Higher For Companies',
  },
  {
    src: '/assets/users/store-three.jpeg',
    alt: 'Pixel Pets and JOBY Buddy',
    caption: 'Pets & JOBY Buddy',
    detail: 'Equip Interactive Pixel Companions With Bounce Physics & Chats',
  },
  {
    src: '/assets/users/points-one.jpeg',
    alt: 'Points dashboard overview',
    caption: 'Points Balance',
    detail: 'Track Earned Points From Daily Games And Check-Ins',
  },
  {
    src: '/assets/users/points-two.jpeg',
    alt: 'Points earning detail',
    caption: 'Streak Rewards',
    detail: 'Every Check-In And Game Win Builds Your Balance',
  },
  {
    src: '/assets/users/awesome.jpeg',
    alt: 'Achievement celebration',
    caption: 'Milestone Celebration',
    detail: 'Rewarding Feedback When You Level Up Your Profile',
  },
  {
    src: '/assets/users/company-view-one.jpeg',
    alt: 'Profile Views notification list',
    caption: 'Profile Views Tracker',
    detail: 'See Which Companies Viewed Your Profile With Unread Indicators',
  },
  {
    src: '/assets/users/company-view-two.jpeg',
    alt: 'Company profile view detail',
    caption: 'Company View Details',
    detail: 'Two Stage Notifications So You Never Miss Recruiter Interest',
  },
  {
    src: '/assets/users/edit-profile-one.jpeg',
    alt: 'Cascading job category selection',
    caption: '17 Job Categories',
    detail: 'Cascading Category → Job Title Selection For Accurate Matching',
  },
  {
    src: '/assets/users/edit-profile-two.jpeg',
    alt: 'Profile editing details',
    caption: 'Structured Role Info',
    detail: 'Normalized Mid Level & On Site Nomenclature',
  },
  {
    src: '/assets/users/experince.jpeg',
    alt: 'Experience and work type',
    caption: 'Experience & Work Type',
    detail: 'Highlight Seniority And Preferred Work Arrangement',
  },
  {
    src: '/assets/users/links.jpeg',
    alt: 'Social links setup',
    caption: 'Social Links',
    detail: 'Connect GitHub, LinkedIn, Behance, Or Personal Sites',
  },
  {
    src: '/assets/users/profile-picture.jpeg',
    alt: 'Profile picture upload',
    caption: 'Profile Photo',
    detail: 'Clean Avatar Upload For A Polished First Impression',
  },
  {
    src: '/assets/users/show-cv.jpeg',
    alt: 'CV document viewer',
    caption: 'CV Upload & Preview',
    detail: 'In App CV Preview So Companies Can Inspect Fast',
  },
  {
    src: '/assets/users/location-access.jpeg',
    alt: 'Location permission request',
    caption: 'Location Access',
    detail: 'Clear Permission Prompt For Accurate Nearby Matching',
  },
  {
    src: '/assets/users/location.jpeg',
    alt: 'Location selection view',
    caption: 'Location Overview',
    detail: 'Set Your City And Preferred Work Region',
  },
  {
    src: '/assets/users/pick-location.jpeg',
    alt: 'Native GPS location picker',
    caption: 'Native GPS Picker',
    detail: 'Pinpoint Your Exact Location On The Interactive Map',
  },
  {
    src: '/assets/users/settings.jpeg',
    alt: 'Job seeker settings',
    caption: 'Seeker Settings',
    detail: 'Manage Profile Views, Account Preferences, And Support',
  },
  {
    src: '/assets/users/rate-app.jpeg',
    alt: 'Rate the JOBY app',
    caption: 'Rate JOBY',
    detail: 'Share Your Rating Right From The App',
  },
]

// Company Screens 

export const COMPANY_SCREENS: MockupItem[] = [
  {
    src: '/assets/company/talent-list.jpeg',
    alt: 'Company Home talent discovery list',
    caption: 'Talent Discovery',
    detail: 'Horizontal Category Filters, More Sheet, And Crown Ranked Candidates',
  },
  {
    src: '/assets/company/show-talent.jpeg',
    alt: 'Talent detail card',
    caption: 'Instant Talent Preview',
    detail: 'Inspect Role, Experience Level, And Crowns Without Leaving The Feed',
  },
  {
    src: '/assets/company/talent-profile.jpeg',
    alt: 'Full talent profile view',
    caption: 'Full Candidate Profile',
    detail: 'Review Structured Skills, Location, And CV In One Tap',
  },
  {
    src: '/assets/company/talent-profile-two.jpeg',
    alt: 'Talent profile links and CV section',
    caption: 'Links & CV Inspection',
    detail: 'Access Social Links And Uploaded CV Documents Directly',
  },
  {
    src: '/assets/company/saved-talents.jpeg',
    alt: 'Saved talents collection',
    caption: 'Saved Talent Bookmarks',
    detail: 'Shortlist Top Candidates For Active Roles',
  },
  {
    src: '/assets/company/setup-company-profile.jpeg',
    alt: 'Company profile setup',
    caption: 'Company Onboarding',
    detail: 'Set Up Your Company Brand And Hiring Presence Quickly',
  },
  {
    src: '/assets/company/edit-profile.jpeg',
    alt: 'Edit company profile',
    caption: 'Edit Company Profile',
    detail: 'Keep Company Details, Industry, And Info Up To Date',
  },
  {
    src: '/assets/company/setting.jpeg',
    alt: 'Company settings screen',
    caption: 'Company Settings',
    detail: 'Clean Workspace Controls For Your Hiring Team',
  },
  {
    src: '/assets/company/rate-app.jpeg',
    alt: 'Company rate app screen',
    caption: 'Rate JOBY',
    detail: 'Quick In App Feedback For Hiring Teams',
  },
  {
    src: '/assets/company/empty-talent-list.jpeg',
    alt: 'Empty talent list state',
    caption: 'Empty Filter State',
    detail: 'Clear Guidance When No Candidates Match A Filter',
  },
  {
    src: '/assets/company/empty-saved.jpeg',
    alt: 'Empty saved talents state',
    caption: 'Empty Bookmarks State',
    detail: 'Friendly Prompt To Start Bookmarking Talent',
  },
]

//  Feature Card Groupings 

export const JOB_SEEKER_FEATURES = {
  profiles: {
    title: 'Smart Profiles & Cascading Job Selection',
    eyebrow: 'Smart Profiles',
    description:
      'Build a standout profile with 17 hierarchical Job Categories → Job Titles (Software Engineering, Data & AI, DevOps, Cloud & Infrastructure, Cybersecurity, Design & Creative, Engineering, Healthcare, and more). Normalized Mid Level & On Site nomenclature, CV upload, preview, social links, and native GPS location picking make matching effortless.',
    highlights: [
      '17 Job Categories → Titles',
      'Mid Level & On Site Standards',
      'CV Preview & Social Links',
      'Native GPS Location Picker',
    ],
    screens: [
      USER_SCREENS.find((s) => s.src.includes('profile-one'))!,
      USER_SCREENS.find((s) => s.src.includes('pick-location'))!,
    ],
  },
  gamification: {
    title: 'Daily Mini Games Hub',
    eyebrow: 'Gamification',
    description:
      'Turn daily momentum into real career visibility. Play 4 interactive daily mini games that reset at 12:00 AM and sync progress across all your devices via Supabase, earning Points every day you show up.',
    highlights: [
      '4 Interactive Mini Games',
      '12:00 AM Daily Reset',
      'Supabase Cross Device Sync',
    ],
    screens: [
      USER_SCREENS.find((s) => s.src.includes('game-screen-one'))!,
      USER_SCREENS.find((s) => s.src.includes('game-one'))!,
    ],
  },
  store: {
    title: 'Rewards Store: Profile Crowns & Pixel Pets',
    eyebrow: 'New Economy',
    description:
      'Spend Points earned from mini games and daily check ins in the upgraded Rewards Store. Mint Profile Crowns (100 Points = 1 Crown) to boost your visibility and rank higher at the top of Company discovery lists, or unlock adorable Pixel Pets (Pixel Cat, Pixel Puppy, Pixel Owl, Pixel Fox, Pixel Dragon) and JOBY Buddy solo with drag and fling bounce physics and playful single word chats.',
    highlights: [
      '100 Points = 1 Profile Crown',
      'Top of Feed Visibility Boost',
      '5 Pixel Pets + JOBY Buddy',
      'Drag & Fling Bounce Physics',
    ],
    screens: [
      USER_SCREENS.find((s) => s.src.includes('store-one'))!,
      USER_SCREENS.find((s) => s.src.includes('store-three'))!,
    ],
  },
  viewsAndUx: {
    title: 'Two Stage Profile Views & Seamless UX',
    eyebrow: 'Visibility & Reliability',
    description:
      'Track exactly which companies viewed your profile inside Settings with clean two stage unread notification indicators, paired with thoughtful offline handling so JOBY stays reliable everywhere.',
    highlights: [
      'Company Profile View Alerts',
      'Unread Notification Badges',
      'Graceful Offline Mode',
    ],
    screens: [
      USER_SCREENS.find((s) => s.src.includes('company-view-one'))!,
      USER_SCREENS.find((s) => s.src.includes('company-view-two'))!,
    ],
  },
} as const

export const COMPANY_FEATURES = {
  discovery: {
    title: 'Upgraded Company Discovery Experience',
    eyebrow: 'Discovery',
    description:
      'Browse talent from a sleek Company Home featuring horizontal category filtering (All + pinned categories + More icon sheet) and Profile Crown based candidate ranking so the most active, standout talent rises to the top.',
    highlights: [
      'Horizontal Category Filters',
      'More Category Sheet',
      'Profile Crown Ranking',
    ],
    screens: [
      COMPANY_SCREENS.find((s) => s.src.includes('talent-list'))!,
      COMPANY_SCREENS.find((s) => s.src.includes('show-talent'))!,
    ],
  },
  profiles: {
    title: 'Instant Profile/CV Inspection & Bookmarks',
    eyebrow: 'Shortlisting',
    description:
      'Inspect structured candidate profiles, CVs, social links, and GPS locations in seconds, and bookmark promising candidates into Saved Talents without losing context.',
    highlights: [
      'One Tap CV & Link Preview',
      'Saved Talent Bookmarks',
      'Structured Role & Level Tags',
    ],
    screens: [
      COMPANY_SCREENS.find((s) => s.src.includes('talent-profile.jpeg'))!,
      COMPANY_SCREENS.find((s) => s.src.includes('saved-talents'))!,
    ],
  },
  workspace: {
    title: 'Streamlined Company Profile & Settings',
    eyebrow: 'Workspace',
    description:
      'Edit your company profile, manage workspace preferences, and share in app ratings from a calm, focused dashboard built for fast moving hiring teams.',
    highlights: [
      'Company Profile Editor',
      'Workspace Settings',
      'In App Rating & Support',
    ],
    screens: [
      COMPANY_SCREENS.find((s) => s.src.includes('edit-profile'))!,
      COMPANY_SCREENS.find((s) => s.src.includes('setting.jpeg'))!,
    ],
  },
} as const

// Live Showcase Tab Collections 

export const MARQUEE_TABS = {
  common: COMMON_SCREENS,
  jobSeekers: USER_SCREENS,
  company: COMPANY_SCREENS,
} as const

// Hero Mockups 

export const HERO_SCREENS = {
  left: COMMON_SCREENS.find((s) => s.src.includes('on_boarding'))!,
  right: COMMON_SCREENS.find((s) => s.src.includes('splash'))!,
} as const
