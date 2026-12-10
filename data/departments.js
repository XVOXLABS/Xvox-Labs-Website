// Extracted verbatim from the Xvox Labs HTML prototype v5 (index.html).
// Do not reword, shorten or remove content without approval (see BUILD_PLAN.md).
// otherCategories are solution categories that have no department page in the prototype (design, rai).
// Approved change (owner, Nov 26, 2026; CLAUDE.md REF-9): unverified delivery durations, speed claims, result
// figures and agent quotes are removed or reworded. Records that held only such text are empty strings.
// Approved change (owner, Dec 7, 2026): homeImage is the picture on the homepage "Our solutions" cards only;
// image stays the picture used on the Solutions pages.

export const departments = [
  {
    "id": "growth",
    "name": "Sales & Marketing",
    "color": "#FF6B4A",
    "tint": "p2",
    "pain": "Win more leads with less manual work.",
    "line": "Social content, search visibility, lead follow-up and proposals.",
    "image": "/images/x-6.webp",
    "homeImage": "/images/home-solutions/growth.webp"
  },
  {
    "id": "cx",
    "name": "Customer Experience",
    "color": "#3DDBA4",
    "tint": "p3",
    "pain": "Answer clients and keep them informed.",
    "line": "Customer support, onboarding, progress updates and virtual try-on.",
    "image": "/images/x-7.webp",
    "homeImage": "/images/home-solutions/cx.webp"
  },
  {
    "id": "bizops",
    "name": "Finance & Reporting",
    "color": "#FFC83D",
    "tint": "p2",
    "pain": "Know your numbers and get paid on time.",
    "line": "Weekly reporting and invoice follow-up.",
    "image": "/images/x-8.webp",
    "homeImage": "/images/home-solutions/bizops.webp"
  },
  {
    "id": "admin",
    "name": "Operations & Admin",
    "color": "#8A5CF6",
    "tint": "p1",
    "pain": "Take routine admin off your team’s plate.",
    "line": "Data entry, tool integrations, phone calls and meeting notes.",
    "image": "/images/x-10.webp",
    "homeImage": "/images/home-solutions/admin.webp"
  },
  {
    "id": "designops",
    "name": "Design Operations",
    "color": "#3D6BFF",
    "tint": "p4",
    "pain": "Keep design work moving without the chaos.",
    "line": "Request intake, asset resizing and design QA.",
    "image": "/images/x-11.webp",
    "homeImage": "/images/home-solutions/designops.webp"
  }
];

export const otherCategories = [
  {
    "id": "design",
    "name": "Design & Brand",
    "color": "#3D6BFF",
    "tint": "p4"
  },
  {
    "id": "rai",
    "name": "Safe AI",
    "color": "#111",
    "tint": "p1"
  }
];
