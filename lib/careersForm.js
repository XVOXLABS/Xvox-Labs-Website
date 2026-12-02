import { RESUME_MAX_BYTES, RESUME_TYPES, applicationRoles, applyForm } from "@/data/careers";
import { isEmail, isPhone, isUrl } from "@/lib/formRules";

// Validates the application fields. Returns an object of error messages (empty when the form is fine).
export function validateApplication({ role, name, email, phone, file, link, intro }) {
  const e = applyForm.errors;
  const errors = {};
  if (!applicationRoles.includes(role)) errors.role = e.role;
  if (!name.trim()) errors.name = e.name;
  if (!isEmail(email)) errors.email = e.email;
  if (!isPhone(phone)) errors.phone = e.phone;
  if (!file) errors.resume = e.resume;
  else if (!RESUME_TYPES.some((type) => file.name.toLowerCase().endsWith(type))) errors.resume = e.resume;
  else if (file.size > RESUME_MAX_BYTES) errors.resume = e.resumeSize;
  if (link.trim() && !isUrl(link)) errors.link = e.link;
  if (!intro.trim()) errors.intro = e.intro;
  return errors;
}

export function fileSize(bytes) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

// The application as it would be sent to an application service, with the selected role. There is no such
// service yet (demo mode), so nothing is sent; this is the shape a connection would use.
export function buildApplication({ role, name, email, phone, link, intro, file }) {
  return {
    role,
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    link: link.trim() || null,
    introduction: intro.trim(),
    resume: file ? { name: file.name, size: file.size, type: file.type } : null,
  };
}
