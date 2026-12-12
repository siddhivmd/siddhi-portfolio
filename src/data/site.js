// ─────────────────────────────────────────────────────────────
//  PERSONAL INFO, LINKS AND NAVIGATION
//  Edit this file to update your contact details and links.
// ─────────────────────────────────────────────────────────────

// ── PROFILE PHOTO ────────────────────────────────────────────
// To change it, replace src/assets/siddhi-portrait.webp (4:5 portrait works best).
import portrait from '../assets/siddhi-portrait.webp';

export const profile = {
  photo: portrait,
  name: 'Siddhi Deshpande',
  firstName: 'Siddhi',
  shortTitle: 'Software Engineer',
  title: 'Software Engineer | Python Developer | Backend & AI/ML Enthusiast',
  location: 'Chhatrapati Sambhajinagar, Maharashtra, India',
  email: 'deshpandesiddhi13@gmail.com',
};

// ── SOCIAL LINKS ─────────────────────────────────────────────
// Leave a value as '' (empty) to hide that link everywhere on the site.
// Confirmed by Siddhi on 2026-12-12.
export const links = {
  github: 'https://github.com/siddhivmd', //   ← YOUR GITHUB PROFILE URL
  linkedin: 'https://www.linkedin.com/in/siddhivmd/', // ← YOUR LINKEDIN URL
  x: 'https://x.com/sidddhhhhiii', //                  ← YOUR X (TWITTER) URL
  medium: 'https://medium.com/@deshpandesiddhi13', //  ← YOUR MEDIUM URL
  leetcode: 'https://leetcode.com/u/siddhivmd/', //   ← YOUR LEETCODE URL
};

// ── RESUME ───────────────────────────────────────────────────
// Put your PDF at: public/resume/Siddhi_Deshpande_Resume.pdf
// The Download Resume buttons stay disabled until that file exists.
export const resume = {
  file: '/resume/Siddhi_Deshpande_Resume.pdf',
  downloadName: 'Siddhi_Deshpande_Resume.pdf',
};

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
