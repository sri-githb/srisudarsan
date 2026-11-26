/* Project content for the portfolio.
   Replace any images[].src path with a real screenshot later.
   Paths are the only place images are referenced.
   Captions on the page mark the current files as placeholders. */
window.PORTFOLIO_PROJECTS = [
  {
    id: 'leapmile-dashboard',
    title: 'Leapmile Dashboard',
    context: 'Leapmile · Product',
    categories: ['Product Design', 'Dashboard & Web Applications'],
    short: 'Dashboard',
    role: 'UI/UX Designer',
    tools: ['Figma', 'Dashboards', 'Data visualization'],
    summary: 'Desktop and mobile dashboards for operational data and management workflows, designed as part of the Leapmile web dashboard portal.',
    link: '',
    images: [
      {src: 'assets/projects/leapmile-dashboard/01-overview.svg', alt: 'Placeholder dashboard layout for Leapmile Dashboard. Not a screenshot of the finished product.', caption: 'Overview layout', frame: 'desktop'},
      {src: 'assets/projects/leapmile-dashboard/02-screens.svg', alt: 'Placeholder operations screen for Leapmile Dashboard. Not a screenshot of the finished product.', caption: 'Operations screen', frame: 'desktop'},
      {src: 'assets/projects/leapmile-dashboard/03-detail.svg', alt: 'Placeholder mobile dashboard layout for Leapmile Dashboard. Not a screenshot of the finished product.', caption: 'Mobile layout', frame: 'mobile'}
    ],
    background: 'Leapmile’s web dashboard portal is where operational data and management workflows are reviewed. This project is the desktop and mobile dashboard design for that portal.',
    problem: 'Operational data had to be readable and manageable on both desktop and mobile, without a separate visual language from the rest of the Leapmile products.',
    contributions: [
      'Designed the desktop and mobile dashboards end to end in Figma.',
      'Worked through the data-visualization and management workflows used in the portal.',
      'Kept patterns consistent with other Leapmile products.',
      'The role also includes carrying portal work into FlutterFlow, Lovable AI, REST API integration and deployment, and handing off to developers.'
    ],
    process: [
      'Structured the screens in Figma from the operational workflows outward.',
      'Designed desktop and mobile versions of the same dashboard system.',
      'Aligned components with patterns already used across Leapmile products.'
    ],
    development: [
      'Figma was the design source for the portal.',
      'Implementation support on this product line includes FlutterFlow, Lovable AI, REST API integration and deployment, working with the development team.'
    ],
    outcomes: 'Dashboard designs for the company web dashboard portal, covering desktop and mobile operational views. No public performance metrics are included here.'
  },
  {
    id: 'qikpod',
    title: 'Qikpod Smart Lockers',
    context: 'Leapmile · Product',
    categories: ['Product Design', 'Mobile Applications'],
    short: 'Mobile',
    role: 'UI/UX Designer',
    tools: ['Figma', 'Mobile UI', 'Operations UI'],
    summary: 'User-facing and operational interfaces for the smart locker ecosystem, including the end-user experience and the tools used by field employees.',
    link: '',
    images: [
      {src: 'assets/projects/qikpod/01-overview.svg', alt: 'Placeholder mobile layout for the Qikpod end-user app. Not a screenshot of the finished product.', caption: 'End-user flow', frame: 'mobile'},
      {src: 'assets/projects/qikpod/02-screens.svg', alt: 'Placeholder mobile layout for Qikpod field tools. Not a screenshot of the finished product.', caption: 'Field tools', frame: 'mobile'},
      {src: 'assets/projects/qikpod/03-detail.svg', alt: 'Placeholder detail screen for Qikpod Smart Lockers. Not a screenshot of the finished product.', caption: 'Locker detail', frame: 'mobile'}
    ],
    background: 'Qikpod is Leapmile’s smart locker product. The work covers the application interfaces people use to interact with lockers, and the operational tools field employees use.',
    problem: 'The locker ecosystem needs a clear end-user flow and a separate operational interface for field staff, both designed as part of the same product.',
    contributions: [
      'Designed the end-user app in Figma.',
      'Designed the field-employee app in Figma.',
      'Covered both the customer-facing locker experience and the operational screens used in the field.',
      'Worked with developers on handoff. The project record here is the interface design, not a claim of sole engineering ownership.'
    ],
    process: [
      'Mapped the end-user and field-employee interfaces as related parts of one product.',
      'Designed the screens in Figma for mobile use.',
      'Prepared the work for developer handoff.'
    ],
    development: [
      'Design and handoff in Figma.',
      'Broader product implementation at Leapmile includes FlutterFlow, Lovable AI and REST API integration alongside the development team. Those tools are part of the role, not a separate public codebase for this case study.'
    ],
    outcomes: 'Interface designs for the smart locker end-user experience and the field-employee tools. No usage metrics are stated.'
  },
  {
    id: 'nanostore-warehouse',
    title: 'Nanostore & Warehouse Applications',
    context: 'Leapmile · Product & Operations',
    categories: ['Product Design', 'Mobile Applications', 'Dashboard & Web Applications'],
    short: 'Operations',
    role: 'UI/UX Designer',
    tools: ['Figma', 'Admin UI', 'Operations UI', 'Warehouse workflows'],
    summary: 'Consolidated product design for Nanostore nano-warehouse operations and admin tools alongside warehouse management application interfaces.',
    link: '',
    images: [
      {src: 'assets/projects/nanostore/01-overview.svg', alt: 'Placeholder admin layout for Nanostore. Not a screenshot of the finished product.', caption: 'Nanostore admin overview', frame: 'desktop'},
      {src: 'assets/projects/nanostore/02-screens.svg', alt: 'Placeholder mobile operations layout for Nanostore. Not a screenshot of the finished product.', caption: 'Nanostore operations app', frame: 'mobile'},
      {src: 'assets/projects/warehouse-management/01-overview.svg', alt: 'Placeholder warehouse operations layout. Not a screenshot of the finished product.', caption: 'Warehouse operations layout', frame: 'desktop'},
      {src: 'assets/projects/warehouse-management/02-screens.svg', alt: 'Placeholder warehouse task screen. Not a screenshot of the finished product.', caption: 'Warehouse task flow', frame: 'mobile'}
    ],
    background: 'At Leapmile, my product design work spans nano-warehouse operations (Nanostore App & Admin) and warehouse management application interfaces for logistics operations, including client engagements aligned to specific brand guidelines.',
    problem: 'Day-to-day nano-warehouse operations, administration, and warehouse task workflows needed cohesive interfaces that operators and admins could use reliably without disconnected patterns.',
    contributions: [
      'Designed the Nanostore app and admin interfaces in Figma, covering operational screens, administration, and operational controls.',
      'Designed warehouse management application interfaces and workflows in Figma, applying client brand guidelines where required.',
      'Collaborated with product stakeholders and developers through design handoff.'
    ],
    process: [
      'Organized the product surfaces into operations, admin, and control workflows.',
      'Designed desktop and mobile screens in Figma for warehouse and nano-warehouse use cases.',
      'Validated visual consistency against Leapmile patterns and client brand guidelines.'
    ],
    development: [
      'Documented contribution is UI/UX design in Figma and developer handoff. Implementation sat with the engineering team.'
    ],
    outcomes: 'Cohesive app, admin, and warehouse workflow interfaces designed for Leapmile logistics and nano-warehouse operations. No public usage metrics are stated.'
  },
  {
    id: 'ams',
    title: 'AMS Stores, Showcase & SmartDisplay',
    context: 'Leapmile · Product',
    categories: ['Product Design'],
    short: 'Product',
    role: 'UI/UX Designer',
    tools: ['Figma', 'Showcase UI', 'Display layouts'],
    summary: 'Store application interfaces, product showcase screens and display-oriented layouts.',
    link: '',
    images: [
      {src: 'assets/projects/ams/01-overview.svg', alt: 'Placeholder store interface for AMS. Not a screenshot of the finished product.', caption: 'Store interface', frame: 'desktop'},
      {src: 'assets/projects/ams/02-screens.svg', alt: 'Placeholder product showcase layout for AMS. Not a screenshot of the finished product.', caption: 'Showcase', frame: 'desktop'},
      {src: 'assets/projects/ams/03-detail.svg', alt: 'Placeholder display layout for SmartDisplay. Not a screenshot of the finished product.', caption: 'Display layout', frame: 'mobile'}
    ],
    background: 'AMS covers store application interfaces, product showcase screens and display-oriented layouts used to present products.',
    problem: 'Store use, product showcase and display layouts each needed an interface, and they had to read as one product family.',
    contributions: [
      'Designed the store application interfaces in Figma.',
      'Designed product showcase screens.',
      'Designed display-oriented layouts for SmartDisplay.'
    ],
    process: [
      'Designed the three surfaces in Figma: store app, showcase and display layouts.',
      'Kept the presentation consistent across those surfaces.'
    ],
    development: [
      'Documented contribution is interface design and handoff.'
    ],
    outcomes: 'Store, showcase and display interface designs. No usage metrics are included.'
  },
  {
    id: 'leapmile-website',
    title: 'Leapmile Website',
    context: 'Leapmile · Web',
    categories: ['Websites & Development'],
    short: 'Website',
    role: 'Designer and Developer',
    tools: ['Figma', 'FlutterFlow', 'Lovable AI', 'Hosting'],
    summary: 'Company website designed and built from the interface through content, hosting and deployment.',
    link: '',
    images: [
      {src: 'assets/projects/leapmile-website/01-overview.svg', alt: 'Placeholder website hero for the Leapmile site. Not a screenshot of the finished product.', caption: 'Homepage layout', frame: 'desktop'},
      {src: 'assets/projects/leapmile-website/02-screens.svg', alt: 'Placeholder interior page for the Leapmile site. Not a screenshot of the finished product.', caption: 'Interior page', frame: 'desktop'},
      {src: 'assets/projects/leapmile-website/03-detail.svg', alt: 'Placeholder mobile website layout for the Leapmile site. Not a screenshot of the finished product.', caption: 'Mobile page', frame: 'mobile'}
    ],
    background: 'Leapmile needed a company website that could be designed, built, and then maintained: content, assets, hosting and deployment.',
    problem: 'The site had to move from interface design to a live website, with someone owning content and deployment after launch.',
    contributions: [
      'Designed the website.',
      'Built the website.',
      'Managed content, assets, hosting and deployment.'
    ],
    process: [
      'Designed the site in Figma.',
      'Implemented it with FlutterFlow and Lovable AI.',
      'Took it through hosting and deployment, then continued managing content and assets.'
    ],
    development: [
      'FlutterFlow and Lovable AI for implementation.',
      'Content and asset updates after launch.',
      'Hosting and deployment.'
    ],
    outcomes: 'A live company website taken from design through implementation and deployment. Traffic or conversion figures are not stated.'
  },
  {
    id: 'documentation-builder',
    title: 'Documentation Builder',
    context: 'Leapmile · Internal',
    categories: ['Dashboard & Web Applications', 'Websites & Development'],
    short: 'Web app',
    role: 'Designer and Developer',
    tools: ['Product design', 'Web development', 'Documentation'],
    summary: 'An internal documentation platform designed and built to replace the existing GitBook workflow.',
    link: '',
    images: [
      {src: 'assets/projects/documentation-builder/01-overview.svg', alt: 'Placeholder documentation layout. Not a screenshot of the finished product.', caption: 'Docs home', frame: 'desktop'},
      {src: 'assets/projects/documentation-builder/02-screens.svg', alt: 'Placeholder article layout for the documentation builder. Not a screenshot of the finished product.', caption: 'Article view', frame: 'desktop'},
      {src: 'assets/projects/documentation-builder/03-detail.svg', alt: 'Placeholder editor layout for the documentation builder. Not a screenshot of the finished product.', caption: 'Editing view', frame: 'desktop'}
    ],
    background: 'Leapmile’s documentation lived in GitBook. This project is an internal platform designed and built to replace that workflow.',
    problem: 'The existing GitBook workflow needed a replacement that the team could design and run itself.',
    contributions: [
      'Defined the experience for the documentation platform.',
      'Implemented the platform.',
      'Aimed the product at replacing the GitBook workflow, covering both design and build.'
    ],
    process: [
      'Designed the documentation experience around reading and maintaining docs.',
      'Implemented the web product as part of the same effort.',
      'Treated it as an internal tool rather than a marketing site.'
    ],
    development: [
      'Web development of the documentation platform.',
      'A specific framework list is not recorded on this project beyond that implementation work.'
    ],
    outcomes: 'An internal documentation platform created to replace GitBook. Adoption numbers are not stated.'
  },
  {
    id: 'dental-clinic',
    title: 'Dental Clinic Website',
    context: 'Freelance',
    categories: ['Freelance & Creative Work', 'Websites & Development'],
    short: 'Freelance',
    role: 'Designer and Developer',
    tools: ['Figma', 'HTML', 'CSS', 'JavaScript'],
    summary: 'A freelance clinic website designed and built from the interface through front-end implementation.',
    link: '',
    images: [
      {src: 'assets/projects/dental-clinic/01-overview.svg', alt: 'Placeholder website layout for a dental clinic site. Not a screenshot of the finished product.', caption: 'Homepage layout', frame: 'desktop'},
      {src: 'assets/projects/dental-clinic/02-screens.svg', alt: 'Placeholder interior page for a dental clinic site. Not a screenshot of the finished product.', caption: 'Interior page', frame: 'desktop'},
      {src: 'assets/projects/dental-clinic/03-detail.svg', alt: 'Placeholder mobile layout for a dental clinic site. Not a screenshot of the finished product.', caption: 'Mobile page', frame: 'mobile'}
    ],
    background: 'Freelance website for a dental clinic. The engagement covered the interface and the front-end build.',
    problem: 'The clinic needed a website designed for its services and implemented as a working front end.',
    contributions: [
      'Designed the interface in Figma.',
      'Built the front end with HTML, CSS and JavaScript.'
    ],
    process: [
      'UI design in Figma.',
      'Front-end implementation of the approved design.'
    ],
    development: [
      'HTML, CSS and JavaScript.',
      'A public project URL is not on file for this case study.'
    ],
    outcomes: 'A clinic website designed and implemented. No traffic metrics are stated.'
  },
  {
    id: 'ca-academy',
    title: 'CA Academy Website',
    context: 'Freelance',
    categories: ['Freelance & Creative Work', 'Websites & Development'],
    short: 'Freelance',
    role: 'Designer and Developer',
    tools: ['Figma', 'HTML', 'CSS', 'JavaScript'],
    summary: 'A freelance academy website designed and built from the interface through front-end implementation.',
    link: '',
    images: [
      {src: 'assets/projects/ca-academy/01-overview.svg', alt: 'Placeholder website layout for a CA academy site. Not a screenshot of the finished product.', caption: 'Homepage layout', frame: 'desktop'},
      {src: 'assets/projects/ca-academy/02-screens.svg', alt: 'Placeholder course page for a CA academy site. Not a screenshot of the finished product.', caption: 'Course page', frame: 'desktop'},
      {src: 'assets/projects/ca-academy/03-detail.svg', alt: 'Placeholder mobile layout for a CA academy site. Not a screenshot of the finished product.', caption: 'Mobile page', frame: 'mobile'}
    ],
    background: 'Freelance website for a CA academy. As with the clinic site, the work ran from UI design through front-end implementation.',
    problem: 'The academy needed a site that could present its offering and be built as a straightforward front end.',
    contributions: [
      'Designed the interface in Figma.',
      'Built the front end with HTML, CSS and JavaScript.'
    ],
    process: [
      'UI design in Figma.',
      'Front-end implementation of the approved design.'
    ],
    development: [
      'HTML, CSS and JavaScript.',
      'A public project URL is not on file for this case study.'
    ],
    outcomes: 'An academy website designed and implemented. No enrolment or traffic metrics are stated.'
  },
  {
    id: 'plan-my-wedding',
    title: 'Plan My Wedding',
    context: 'Independent · Concept',
    categories: ['Freelance & Creative Work', 'Mobile Applications'],
    short: 'Concept',
    role: 'UI/UX Designer',
    tools: ['Figma', 'Mobile app', 'UX'],
    summary: 'A wedding-planning app concept for organizing activities with flexible, personalized guidance.',
    link: '',
    images: [
      {src: 'assets/projects/plan-my-wedding/01-overview.svg', alt: 'Placeholder mobile concept for Plan My Wedding. Not a screenshot of a shipped product.', caption: 'Planning home', frame: 'mobile'},
      {src: 'assets/projects/plan-my-wedding/02-screens.svg', alt: 'Placeholder checklist concept for Plan My Wedding. Not a screenshot of a shipped product.', caption: 'Activity list', frame: 'mobile'},
      {src: 'assets/projects/plan-my-wedding/03-detail.svg', alt: 'Placeholder guidance screen for Plan My Wedding. Not a screenshot of a shipped product.', caption: 'Guidance', frame: 'mobile'}
    ],
    background: 'An independent app concept about planning a wedding: organizing the activities involved, with room for flexible and personalized guidance.',
    problem: 'Wedding planning spreads across many activities. The concept explores an app that keeps those activities organized and the guidance adaptable.',
    contributions: [
      'Designed the concept in Figma.',
      'Focused the flow on organizing activities and offering personalized guidance.',
      'This is a concept study. It is not presented as a launched product.'
    ],
    process: [
      'Explored the mobile flow in Figma.',
      'Shaped the interface around an activity list and guidance, rather than a single static checklist.'
    ],
    development: [],
    outcomes: 'A Figma concept for a wedding-planning app. It has not been described as a shipped product, and there are no user metrics.'
  },
  {
    id: 'ai-jewellery',
    title: 'AI Jewellery Creatives',
    context: 'Independent · AI workflow',
    categories: ['Freelance & Creative Work'],
    short: 'Creative',
    role: 'Builder',
    tools: ['AI image tools', 'WhatsApp', 'Instagram'],
    summary: 'An AI-assisted workflow for generating jewellery creatives used in WhatsApp and Instagram status posts.',
    link: '',
    images: [
      {src: 'assets/projects/ai-jewellery/01-overview.svg', alt: 'Placeholder jewellery creative layout. Not a finished client artwork file.', caption: 'Creative frame', frame: 'board'},
      {src: 'assets/projects/ai-jewellery/02-screens.svg', alt: 'Placeholder status-post layout for jewellery creatives. Not a finished client artwork file.', caption: 'Status format', frame: 'mobile'},
      {src: 'assets/projects/ai-jewellery/03-detail.svg', alt: 'Placeholder jewellery detail composition. Not a finished client artwork file.', caption: 'Detail composition', frame: 'board'}
    ],
    background: 'A personal workflow for producing jewellery images for WhatsApp and Instagram status, using AI image tools rather than a traditional product UI.',
    problem: 'Status posts need a steady supply of jewellery creatives. The work was a repeatable way to generate those images.',
    contributions: [
      'Set up an AI-assisted image workflow for jewellery creatives.',
      'Aimed the output at WhatsApp and Instagram status formats.'
    ],
    process: [
      'Used AI image tools to generate jewellery creatives.',
      'Prepared the results for status-post formats.'
    ],
    development: [
      'This is an image-generation workflow, not a shipped application. No custom app stack is claimed.'
    ],
    outcomes: 'A working way to produce jewellery status creatives. Reach or sales figures are not stated.'
  },
  {
    id: 'brand-and-logo',
    title: 'Brand & Logo Design',
    context: 'Graphic design',
    categories: ['Freelance & Creative Work'],
    short: 'Brand',
    role: 'Graphic Designer',
    tools: ['Illustrator', 'Photoshop', 'Branding'],
    summary: 'Logo and brand identity assets created for small businesses and personal clients.',
    link: '',
    images: [
      {src: 'assets/projects/brand-and-logo/01-overview.svg', alt: 'Placeholder logo board. Not a client’s finished identity.', caption: 'Mark studies', frame: 'board'},
      {src: 'assets/projects/brand-and-logo/02-screens.svg', alt: 'Placeholder identity board. Not a client’s finished identity.', caption: 'Identity board', frame: 'board'},
      {src: 'assets/projects/brand-and-logo/03-detail.svg', alt: 'Placeholder brand application board. Not a client’s finished identity.', caption: 'Applications', frame: 'board'}
    ],
    background: 'Logo and brand identity work for small businesses and personal clients, produced as graphic design rather than product UI.',
    problem: 'Small clients needed identity assets — a logo and the basic brand pieces around it — that could be used consistently.',
    contributions: [
      'Designed logos and brand identity assets.',
      'Produced the artwork in Illustrator and Photoshop.',
      'Followed each client’s brief. Individual client names are not listed.'
    ],
    process: [
      'Explored marks and lockups.',
      'Prepared identity assets for use by the client.'
    ],
    development: [],
    outcomes: 'Logo and brand assets delivered to small businesses and personal clients. No award or revenue claims are included.'
  }
];
