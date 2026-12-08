// Case study detail pages (owner, Dec 7, 2026). The text below is the owner's own write-up of each project,
// supplied for these pages; it is shown as written. Only these four projects have details so far: the other
// case study cards on the Solutions pages stay "Coming Soon" and do not link. No figures, results or
// testimonials were supplied, so none are shown.
export const caseStudyText = {
  breadcrumbRoot: { text: "Solutions", href: "/solutions" },
  breadcrumbList: "Case Studies",
  visit: "Visit live website",
  contact: "Contact Us",
  facts: { industry: "Industry", type: "Project type", status: "Status", website: "Live website" },
  overviewTitle: "Project overview",
  objectiveTitle: "Design objective",
  highlightsTitle: "Design highlights",
  finalTitle: "Final design",
  moreTitle: "More case studies",
  view: "View case study",
  completed: "Completed",
  challengeLabel: "The challenge",
  processLabel: "Process",
  processTitle: "Process, week by week",
  buyEyebrow: "Ways to buy",
  buyTitle: "Choose how much you hand over.",
  planningLabel: "Design planning",
  planningTitle: "How we planned it.",
  structureLabel: "Information architecture",
  structureTitle: "How the site is organised.",
  navTitle: "Main navigation",
  footerTitle: "Footer links",
  pageTitle: "Home page, section by section",
  flowLabel: "User flow",
  flowTitle: "From first visit to enquiry.",
  draftNote: "Planning, structure and flow are drafted from the live website and await the owner's review.",
  selectedTitle: "Selected work",
  selectedLead: "Explore our website design and digital experiences.",
  relatedEyebrow: "Related",
  relatedTitle: "Pieces of this, ready to download.",
};

// Optional fields, shown only when supplied: `process` (steps with title, text and an optional label such as a
// week) and `related` (marketplace item ids). Nothing is invented for a project that has none. The related items
// for Akshaya Holidays were chosen by the agent because their names are about travel; the owner to confirm.

export const caseStudies = [
  {
    id: "akshaya-holidays",
    name: "Akshaya Holidays",
    tagline: "Discover destinations. Explore experiences. Plan your next journey.",
    industry: "Travel & Tourism",
    type: "Website Design · UI/UX Design",
    status: "Completed",
    overview: [
      "Akshaya Holidays is a travel website offering domestic and international tour packages, curated holiday experiences, group tours and visa services.",
      "The website brings together destination discovery, holiday packages and travel services within a single platform.",
    ],
    objective: "Create an engaging travel browsing experience that helps users discover destinations, explore tour packages and access travel-related services.",
    highlights: [
      "Destination-focused content presentation",
      "Tour package cards with pricing and duration",
      "Domestic and international travel categories",
      "Curated holiday experiences",
      "Dedicated visa service section",
      "Travel enquiry and contact navigation",
    ],
    finalDesign: "A travel website that combines destination discovery, holiday information and travel service accessibility.",
    website: "https://www.akshayaholidays.com/",
    process: [
      {
        "label": "Week 1",
        "title": "Discovery and content mapping",
        "text": "Map destinations, package types, group tours and visa services into the site structure and agree the enquiry routes.",
        "points": [
          "Listed destinations, package types and services",
          "Grouped tours into domestic, international and group",
          "Agreed the visa and enquiry routes",
          "Chose which packages lead the home page"
        ],
        "outputs": [
          "Content map",
          "Package types",
          "Enquiry routes"
        ]
      },
      {
        "label": "Week 2",
        "title": "Wireframes and package card",
        "text": "Lay out the home page sections and design the package card that repeats across the site.",
        "points": [
          "Sketched the home page as browse sections",
          "Designed one package card for reuse",
          "Planned destination and visa pages",
          "Set the navigation and footer links"
        ],
        "outputs": [
          "Wireframes",
          "Package card",
          "Navigation"
        ]
      },
      {
        "label": "Week 3",
        "title": "Visual design and pages",
        "text": "Apply the photography-led style to the home, destination, visa and blog pages.",
        "points": [
          "Applied photography-led styling",
          "Designed destination, visa and blog pages",
          "Set type, colour and spacing",
          "Reviewed the pages together"
        ],
        "outputs": [
          "Home page",
          "Destination pages",
          "Visa page"
        ]
      },
      {
        "label": "Week 4",
        "title": "Build, responsive check and handover",
        "text": "Build the pages, check them on desktop, tablet and phone, and hand over the live website.",
        "points": [
          "Built pages and reusable components",
          "Checked desktop, tablet and phone",
          "Tested links and enquiry routes",
          "Handed over the live website"
        ],
        "outputs": [
          "Live website",
          "Responsive check",
          "Handover"
        ]
      }
    ],
    details: {
      "planning": [
        {
          "title": "Who it is for",
          "text": "Travellers comparing domestic and international holidays, joining group tours or applying for a visa."
        },
        {
          "title": "What it has to do",
          "text": "Make it quick to move from a destination or tour idea to a package, its duration and price, and then to an enquiry."
        },
        {
          "title": "How we planned it",
          "text": "Content first: destinations, package types and services were grouped before any screen was designed, so one package card pattern could be reused across the site."
        }
      ],
      "nav": [
        "Home",
        "About",
        "India",
        "Our Services",
        "Visa",
        "Blog",
        "Contact Us"
      ],
      "footerNav": [
        "Group Tours",
        "Tour Packages",
        "Destination",
        "Blogs",
        "FAQ",
        "Terms & Conditions",
        "Privacy Policy"
      ],
      "pageOrder": [
        "Hero: Explore Holidays Your Way",
        "Upcoming Group Tours",
        "Trending Holiday Deals",
        "Hidden Gem in India",
        "Apply Your Visa",
        "Most Visited Locations",
        "Travel guides from the blog",
        "Visitor reviews",
        "Email updates sign-up"
      ],
      "flow": [
        {
          "title": "Arrive and get inspired",
          "text": "The home page opens with the holiday promise and the most-wanted tours."
        },
        {
          "title": "Browse by destination or tour type",
          "text": "Visitors choose India, an international destination, a group tour or a deal."
        },
        {
          "title": "Open a package",
          "text": "Each package card shows its name, number of days and price so options can be compared quickly."
        },
        {
          "title": "Enquire or apply",
          "text": "Contact details and the enquiry route stay one click away; visa applications have their own entry."
        }
      ],
    },
    related: ["bp-travel-planning", "sk-enquiry-summarizer"],
  },
  {
    id: "unthink",
    name: "Unthink.ai",
    tagline: "Connecting physical experiences with AI-powered commerce.",
    industry: "Artificial Intelligence & Commerce",
    type: "Website Design · UI/UX Design",
    status: "Completed",
    overview: [
      "Unthink.ai is an AI-powered commerce platform that connects physical retail, events and digital shopping experiences through personalized technology.",
      "The website introduces its technology, product offerings and interactive commerce solutions to businesses and brands.",
    ],
    objective: "Communicate complex AI-powered commerce solutions through a structured and accessible digital experience.",
    highlights: [
      "Product-focused website structure",
      "AI commerce solution presentation",
      "Technology and innovation sections",
      "Product journey storytelling",
      "Brand partnership showcase",
      "Demo request call to action",
    ],
    finalDesign: "A technology-focused website presenting Unthink.ai’s capabilities, innovation and experiential commerce solutions.",
    website: "https://www.unthink.ai/",
    process: [
      {
        "label": "Week 1",
        "title": "Discovery and message mapping",
        "text": "Order the story from problem to solution to proof and decide what belongs on the Product, Innovation and Team pages.",
        "points": [
          "Defined the story from problem to proof",
          "Listed the product capabilities to explain",
          "Decided what belongs on each page",
          "Agreed the demo request path"
        ],
        "outputs": [
          "Message map",
          "Page list",
          "Demo path"
        ]
      },
      {
        "label": "Week 2",
        "title": "Structure and wireframes",
        "text": "Lay out the product, innovation and team pages and the Book a Demo path.",
        "points": [
          "Sketched product, innovation and team pages",
          "Ordered sections from problem to solution",
          "Planned the Book a Demo button placement",
          "Set the navigation"
        ],
        "outputs": [
          "Wireframes",
          "Page structure",
          "Navigation"
        ]
      },
      {
        "label": "Week 3",
        "title": "Visual design and sections",
        "text": "Design the capability sections, partner logos, article cards and team profiles in one technology-focused style.",
        "points": [
          "Designed capability and AI sections",
          "Added partner logos and article cards",
          "Designed team profiles",
          "Kept one technology-focused style"
        ],
        "outputs": [
          "Capability sections",
          "Article cards",
          "Team profiles"
        ]
      },
      {
        "label": "Week 4",
        "title": "Build, responsive check and handover",
        "text": "Build the pages, simplify dense sections for smaller screens and hand over the live website.",
        "points": [
          "Built the pages and sections",
          "Simplified dense sections for small screens",
          "Tested links and the demo button",
          "Handed over the live website"
        ],
        "outputs": [
          "Live website",
          "Responsive check",
          "Handover"
        ]
      }
    ],
    details: {
      "planning": [
        {
          "title": "Who it is for",
          "text": "Retail brands, event organisers and partners who need to understand an AI-powered commerce platform quickly."
        },
        {
          "title": "What it has to do",
          "text": "Explain a complex product in plain steps, show the technology behind it, and lead to a demo request."
        },
        {
          "title": "How we planned it",
          "text": "The message was ordered from problem to solution to proof: the gap in physical commerce, the connected journey, then the technology and the team."
        }
      ],
      "nav": [
        "Innovation & IP",
        "Product Offering",
        "About & Team",
        "Blog",
        "Book a Demo"
      ],
      "footerNav": [
        "Privacy Policy",
        "Terms & Conditions"
      ],
      "pageOrder": [
        "Hero: Experiential Commerce",
        "Trusted by innovative brands",
        "The physical conversion gap",
        "From discovery to checkout, one connected journey",
        "Product capabilities and experiences",
        "AI-powered intelligence",
        "Leadership and team",
        "Demo request"
      ],
      "flow": [
        {
          "title": "Understand the idea",
          "text": "The hero names the offer: experiential commerce at stores, events and online."
        },
        {
          "title": "See the problem and the journey",
          "text": "Short sections explain the gap and the discover, personalize and settle steps."
        },
        {
          "title": "Check the product and the proof",
          "text": "Product Offering and Innovation & IP pages give the detail and the credibility."
        },
        {
          "title": "Book a demo",
          "text": "The Book a Demo button stays in the header, so the next step is always visible."
        }
      ],
    },
  },
  {
    id: "varun-architects",
    name: "Varun Architects",
    tagline: "Thoughtful architecture. Refined interiors. Meaningful spaces.",
    industry: "Architecture & Interior Design",
    type: "Website Design · UI/UX Design",
    status: "Completed",
    overview: [
      "Varun Architects is an architecture and interior design practice offering architectural planning, construction and interior design services.",
      "The website showcases completed projects, professional expertise and design services.",
    ],
    objective: "Create a portfolio-driven digital experience that highlights architectural projects, communicates design expertise and encourages client enquiries.",
    highlights: [
      "Architecture-focused project showcase",
      "Dedicated architectural and interior design sections",
      "Residential project portfolio",
      "Client testimonials",
      "Service information",
      "Appointment booking call to action",
    ],
    finalDesign: "A portfolio-led architecture website that presents completed projects, design services and professional expertise.",
    website: "https://varunarchitects.com/",
    process: [
      {
        "label": "Week 1",
        "title": "Discovery and portfolio planning",
        "text": "Choose which projects lead the site and separate the Architecture and Interior services.",
        "points": [
          "Chose the projects that lead the site",
          "Separated Architecture and Interior services",
          "Listed testimonials and credentials",
          "Agreed the appointment call to action"
        ],
        "outputs": [
          "Project list",
          "Service split",
          "Appointment path"
        ]
      },
      {
        "label": "Week 2",
        "title": "Wireframes and page structure",
        "text": "Lay out the home, services, Projects and contact pages with the appointment call to action.",
        "points": [
          "Sketched the home and Projects pages",
          "Planned the service pages",
          "Placed the appointment buttons",
          "Set the navigation and footer links"
        ],
        "outputs": [
          "Wireframes",
          "Page structure",
          "Navigation"
        ]
      },
      {
        "label": "Week 3",
        "title": "Visual design and pages",
        "text": "Design large image-led project sections, service pages and client testimonials.",
        "points": [
          "Designed large image-led project sections",
          "Designed Architecture and Interior pages",
          "Added client testimonials",
          "Set type and spacing"
        ],
        "outputs": [
          "Project pages",
          "Service pages",
          "Testimonials"
        ]
      },
      {
        "label": "Week 4",
        "title": "Build, responsive check and handover",
        "text": "Build the pages, adapt the image grids for smaller screens and hand over the live website.",
        "points": [
          "Built the pages and image grids",
          "Adapted grids for smaller screens",
          "Tested the contact and booking routes",
          "Handed over the live website"
        ],
        "outputs": [
          "Live website",
          "Responsive check",
          "Handover"
        ]
      }
    ],
    details: {
      "planning": [
        {
          "title": "Who it is for",
          "text": "Homeowners and developers looking for an architect or interior designer, who judge a practice by its completed work."
        },
        {
          "title": "What it has to do",
          "text": "Put projects first, explain the architecture and interior services, and make booking an appointment easy."
        },
        {
          "title": "How we planned it",
          "text": "The portfolio drives the layout: recent works sit high on the home page and link to the full project list."
        }
      ],
      "nav": [
        "Home",
        "About",
        "Architecture",
        "Interior",
        "Projects",
        "Blog",
        "Contact"
      ],
      "footerNav": [
        "Terms & Conditions",
        "Privacy Policies"
      ],
      "pageOrder": [
        "Hero: Built on Experience. Designed for Living.",
        "About the practice",
        "Recent works",
        "Architectural solutions",
        "Call to action: let's bring your vision to life",
        "Design reports and updates (blog)",
        "Contact and Book an appointment"
      ],
      "flow": [
        {
          "title": "Get a first impression",
          "text": "A full-width hero sets the tone with the practice's promise."
        },
        {
          "title": "Look at the work",
          "text": "Recent works lead to the full Projects page, grouped by architecture and interior."
        },
        {
          "title": "Learn the services",
          "text": "Dedicated Architecture and Interior pages explain what the practice offers."
        },
        {
          "title": "Book an appointment",
          "text": "Appointment buttons and the contact page close the journey."
        }
      ],
    },
  },
  {
    id: "texelq",
    name: "TexelQ",
    tagline: "Precision engineering. Global manufacturing solutions.",
    industry: "Engineering & Manufacturing",
    type: "Website Design · UI/UX Design",
    status: "Completed",
    overview: [
      "TexelQ provides precision machining, castings, forgings and engineering solutions for automotive, non-automotive and aerospace industries.",
      "The website presents its manufacturing capabilities, engineering expertise and production processes to potential business clients.",
    ],
    objective: "Create a structured corporate website that communicates technical capabilities and simplifies access to manufacturing information and business enquiries.",
    highlights: [
      "Manufacturing capability showcase",
      "Industry-focused navigation",
      "Engineering service presentation",
      "Step-by-step production process",
      "Quality and manufacturing credentials",
      "Quote request call to action",
    ],
    finalDesign: "A B2B manufacturing website that presents technical expertise, industrial capabilities and business enquiry options.",
    website: "https://texelq.framer.website/",
    process: [
      {
        "label": "Week 1",
        "title": "Discovery and capability mapping",
        "text": "List the capabilities, industries and credentials and decide the order a buyer needs them.",
        "points": [
          "Listed capabilities and industries",
          "Collected quality certifications",
          "Ordered content by a buyer's questions",
          "Agreed the quote request path"
        ],
        "outputs": [
          "Capability list",
          "Industry list",
          "Quote path"
        ]
      },
      {
        "label": "Week 2",
        "title": "Wireframes and page structure",
        "text": "Lay out the home, capabilities, industries and quote request pages.",
        "points": [
          "Sketched home and capability pages",
          "Planned industry navigation",
          "Placed the Get a Quote button",
          "Mapped the production process steps"
        ],
        "outputs": [
          "Wireframes",
          "Page structure",
          "Navigation"
        ]
      },
      {
        "label": "Week 3",
        "title": "Visual design and components",
        "text": "Design the capability cards, process steps and certification section in a clean corporate style.",
        "points": [
          "Designed capability cards and icons",
          "Designed the process and certification sections",
          "Set a clean corporate style",
          "Reviewed the pages together"
        ],
        "outputs": [
          "Capability cards",
          "Process steps",
          "Certifications"
        ]
      },
      {
        "label": "Week 4",
        "title": "Build in Framer, check and handover",
        "text": "Build the site in Framer, check it on desktop, tablet and phone and hand over the live website.",
        "points": [
          "Built the site in Framer",
          "Checked desktop, tablet and phone",
          "Tested links and the quote form route",
          "Handed over the live website"
        ],
        "outputs": [
          "Live website",
          "Responsive check",
          "Handover"
        ]
      }
    ],
    details: {
      "planning": [
        {
          "title": "Who it is for",
          "text": "Engineers and buyers in automotive, non-automotive and aerospace who need a build-to-print manufacturing partner."
        },
        {
          "title": "What it has to do",
          "text": "Show capabilities, industries and credentials clearly, and make requesting a quote the obvious next step."
        },
        {
          "title": "How we planned it",
          "text": "The site follows a buyer's questions in order: what can you make, for whom, why you, how the work runs, and how to start."
        }
      ],
      "nav": [
        "Home",
        "Capabilities",
        "Industries",
        "Why TexelQ",
        "About",
        "Contact",
        "Get a Quote"
      ],
      "footerNav": [
        "Capabilities",
        "Blog",
        "Careers",
        "Privacy policy",
        "Terms & Conditions"
      ],
      "pageOrder": [
        "Hero: global solutions for machined castings and sub-assemblies",
        "Core manufacturing capabilities",
        "Why choose TexelQ",
        "Concept to production process",
        "Supplier network and build-to-print",
        "Quality certifications and standards",
        "Recently built custom parts",
        "Trusted manufacturing partners",
        "Quote request"
      ],
      "flow": [
        {
          "title": "Learn what is offered",
          "text": "The hero and capabilities summarise machining, castings and forgings, engineering services and secondary processes."
        },
        {
          "title": "Find the right industry",
          "text": "Industry navigation lets a buyer jump to the sector that matches the part."
        },
        {
          "title": "Build confidence",
          "text": "The production process, supplier network and certifications show how quality is controlled."
        },
        {
          "title": "Request a quote",
          "text": "Get a Quote stays in the header and closes the page, so enquiries start from anywhere."
        }
      ],
    },
  },
];

export const caseStudyById = Object.fromEntries(caseStudies.map((study) => [study.id, study]));
export const caseStudyHref = (id) => `/case-studies/${id}`;
