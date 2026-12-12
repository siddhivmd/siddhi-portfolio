// Describes every section that can be edited from /admin → Content.
// The admin editor builds its forms from this, and the public site uses
// normalizeSection() to sanitize whatever comes back from the database.
//
// Field types:
//   text | textarea | url | checkbox | select (needs `options`)
//   lines  – one item per line            → string[]
//   tags   – comma-separated              → string[]
//   pairs  – "Label: Value" per line      → { label, value }[]

const PROJECT_ICONS = ['bot', 'clinic', 'shield'];
const SKILL_ICONS = ['code', 'server', 'sparkles', 'brain', 'chart', 'cloud'];

export const CONTENT_SECTIONS = [
  {
    key: 'hero',
    label: 'Hero',
    kind: 'object',
    fields: [
      { name: 'eyebrow', label: 'Small badge text', type: 'text' },
      { name: 'headline', label: 'Headline', type: 'text' },
      { name: 'headlineAccent', label: 'Headline (accent part)', type: 'text' },
      { name: 'intro', label: 'Introduction', type: 'textarea' },
    ],
  },
  {
    key: 'about',
    label: 'About',
    kind: 'object',
    fields: [
      { name: 'paragraphs', label: 'Paragraphs (one per line)', type: 'lines' },
      { name: 'facts', label: 'Facts (one "Label: Value" per line)', type: 'pairs' },
    ],
  },
  {
    key: 'skillGroups',
    label: 'Skills',
    kind: 'list',
    itemLabel: 'title',
    fields: [
      { name: 'title', label: 'Group name', type: 'text' },
      { name: 'icon', label: 'Icon', type: 'select', options: SKILL_ICONS },
      { name: 'skills', label: 'Skills (comma-separated)', type: 'tags' },
    ],
  },
  {
    key: 'experience',
    label: 'Experience',
    kind: 'list',
    itemLabel: 'role',
    fields: [
      { name: 'role', label: 'Role', type: 'text' },
      { name: 'company', label: 'Company', type: 'text' },
      { name: 'period', label: 'Period', type: 'text' },
      { name: 'current', label: 'Current role', type: 'checkbox' },
      { name: 'points', label: 'Responsibilities (one per line)', type: 'lines' },
      { name: 'tech', label: 'Technologies (comma-separated)', type: 'tags' },
    ],
  },
  {
    key: 'projects',
    label: 'Projects',
    kind: 'list',
    itemLabel: 'title',
    fields: [
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'subtitle', label: 'Subtitle (optional)', type: 'text' },
      { name: 'tagline', label: 'Tagline', type: 'text' },
      { name: 'icon', label: 'Icon', type: 'select', options: PROJECT_ICONS },
      { name: 'more', label: 'Show under "More projects" (smaller card)', type: 'checkbox' },
      { name: 'points', label: 'Description points (one per line)', type: 'lines' },
      { name: 'tech', label: 'Technologies (comma-separated)', type: 'tags' },
      { name: 'github', label: 'GitHub URL', type: 'url' },
      { name: 'demo', label: 'Live demo URL', type: 'url' },
    ],
  },
  {
    key: 'education',
    label: 'Education',
    kind: 'list',
    itemLabel: 'degree',
    fields: [
      { name: 'degree', label: 'Degree', type: 'text' },
      { name: 'institution', label: 'Institution', type: 'text' },
      { name: 'place', label: 'City', type: 'text' },
      { name: 'period', label: 'Period', type: 'text' },
      { name: 'score', label: 'Score', type: 'text' },
    ],
  },
  {
    key: 'leadership',
    label: 'Leadership',
    kind: 'list',
    itemLabel: 'role',
    fields: [
      { name: 'role', label: 'Role', type: 'text' },
      { name: 'org', label: 'Organization', type: 'text' },
      { name: 'points', label: 'Points (one per line)', type: 'lines' },
    ],
  },
];

export const SECTION_BY_KEY = Object.fromEntries(CONTENT_SECTIONS.map((s) => [s.key, s]));

const MAX_ITEMS = 40;
const MAX_TEXT = 2000;

const text = (v) => (typeof v === 'string' ? v.slice(0, MAX_TEXT) : '');
const list = (v) => (Array.isArray(v) ? v : []).filter((x) => typeof x === 'string' && x.trim()).map((x) => x.trim().slice(0, MAX_TEXT)).slice(0, MAX_ITEMS);

function normalizeField(field, value) {
  switch (field.type) {
    case 'checkbox':
      return value === true;
    case 'lines':
    case 'tags':
      return list(value);
    case 'pairs':
      return (Array.isArray(value) ? value : [])
        .filter((p) => p && typeof p === 'object')
        .map((p) => ({ label: text(p.label).trim(), value: text(p.value).trim() }))
        .filter((p) => p.label && p.value)
        .slice(0, MAX_ITEMS);
    case 'url': {
      const url = text(value).trim();
      return /^https?:\/\//i.test(url) ? url : '';
    }
    default:
      return text(value).trim();
  }
}

function normalizeObject(fields, value) {
  const source = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  return Object.fromEntries(fields.map((f) => [f.name, normalizeField(f, source[f.name])]));
}

/** Clean a section value from the database. Returns null if it's unusable (the site then uses content.js). */
export function normalizeSection(key, value) {
  const section = SECTION_BY_KEY[key];
  if (!section) return null;
  if (section.kind === 'list') {
    if (!Array.isArray(value)) return null;
    const items = value.slice(0, MAX_ITEMS).map((item) => normalizeObject(section.fields, item));
    return items.filter((item) => item[section.itemLabel]);
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  return normalizeObject(section.fields, value);
}
