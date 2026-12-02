// Owner-approved wording and settings for the contact form (Nov 25, 2026). The other field labels and
// options come from the extracted page content in data/.
export const contactForm = {
  "labels": { "phone": "Phone (optional)", "subject": "Subject" },
  "sending": "Sending…",
  "success": { "heading": "Thanks, {name}.", "body": "Your message has been sent." },
  "invalid": "Please complete the highlighted fields with a valid email.",
  "errors": {
    "name": "Enter your name.",
    "email": "Enter a valid email address.",
    "company": "Enter your company name.",
    "subject": "Enter a subject.",
    "message": "Write a message.",
    "phone": "Enter a valid phone number, or leave it empty."
  },
  "failed": "Your message couldn't be sent. Please try again, or email hello@xvoxlabs.com."
};

// The email the team receives.
export const contactEmail = {
  "from": "hello@xvoxlabs.com",
  "to": "hello@xvoxlabs.com",
  "subjectPrefix": "Website enquiry: ",
  "heading": "New enquiry from the website",
  "labels": {
    "name": "Name",
    "email": "Email",
    "phone": "Phone",
    "company": "Company",
    "subject": "Subject",
    "interest": "Interested in",
    "start": "Start",
    "budget": "Budget",
    "tools": "Tools",
    "message": "Message",
    "about": "Topic",
    "path": "Path"
  }
};

// The contact popup (owner's designs, Dec 1, 2026). Its title and field labels come from the /book page.
// The popup has no Subject field: the subject sent is the topic of the button that opened it, or the title.
export const contactPopup = {
  "eyebrow": "Discovery call",
  "steps": ["Tell us a little.", "A person replies with a time.", "We talk for 30 minutes."],
  "lead": "Tell us a little, and a person replies with a time.",
  "voxNote": "Rather not fill in a form? Vox can ask the questions instead.",
  "voxButton": "Ask Vox",
  "voxButtonPhone": "Rather chat? Ask Vox",
  "optional": "(optional)",
  "moreTitle": "Add more detail",
  "placeholders": { "name": "Your name", "email": "you@company.com", "company": "Company name", "phone": "+91", "message": "A sentence or two is plenty." },
  "close": "Close contact form"
};
