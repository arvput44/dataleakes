# Design Guidelines: GlobaLeaks Clone (Whistleblowing Platform)

## Design Approach

**Selected Approach**: Design System (Material Design principles) + Privacy-Focused Reference
- **Justification**: This is a utility-focused, security-critical application where trust, clarity, and accessibility outweigh visual creativity. Drawing inspiration from privacy-focused platforms (ProtonMail, Signal, SecureDrop) while following Material Design's accessibility and component standards.
- **Key Principle**: Professional trustworthiness over visual excitement. Every design choice must reinforce security, anonymity, and user confidence.

## Core Design Elements

### A. Color Palette

**Primary Colors (Trust & Security)**
- Primary Blue: 214 85% 45% (light mode) / 214 75% 65% (dark mode)
  - Conveys trust, security, professionalism
  - Used for CTAs, links, active states
- Neutral Gray Scale: 
  - Background: 0 0% 98% (light) / 220 15% 12% (dark)
  - Surface: 0 0% 100% (light) / 220 15% 16% (dark)
  - Text Primary: 220 15% 15% (light) / 0 0% 95% (dark)
  - Text Secondary: 220 10% 45% (light) / 220 10% 65% (dark)

**Accent Colors (Sparingly)**
- Success Green: 142 70% 45% (light) / 142 60% 55% (dark) - for completed reports
- Warning Amber: 38 90% 50% (light) / 38 80% 60% (dark) - for pending actions
- Error Red: 0 70% 50% (light) / 0 65% 60% (dark) - for critical alerts
- Never use decorative gradients or vibrant accent colors that suggest marketing

**Admin vs Public Visual Separation**
- Public Reporter Interface: Lighter, warmer neutrals with high contrast
- Admin Dashboard: Slightly cooler neutrals, professional data-table aesthetic

### B. Typography

**Font Families**
- Primary: Inter (Google Fonts) - excellent readability, professional, supports 100+ languages
- Monospace: JetBrains Mono - for tokens, technical data, encryption keys

**Type Scale (Tailwind)**
- H1 Hero: text-4xl font-bold tracking-tight (reporter form title)
- H2 Section: text-2xl font-semibold (dashboard sections, admin panel headers)
- H3 Card/Component: text-xl font-semibold (report cards, recipient names)
- Body: text-base leading-relaxed (report content, form instructions)
- Small/Meta: text-sm text-gray-600 (timestamps, metadata, help text)
- Monospace: font-mono text-sm (access tokens, IDs, technical info)

**Hierarchy Rules**
- Use font weight (not size) for subtle hierarchy in data tables
- Maintain WCAG AAA contrast ratios (7:1 for body text, 4.5:1 for large text)
- Never use decorative fonts or script fonts

### C. Layout System

**Spacing Primitives (Tailwind units)**
- Core set: 2, 4, 6, 8, 12, 16, 24 (p-2, m-4, gap-6, space-y-8, etc.)
- Component padding: p-4 (cards), p-6 (panels), p-8 (page containers)
- Section spacing: space-y-8 (form fields), space-y-12 (dashboard sections)
- Grid gaps: gap-4 (tight), gap-6 (standard), gap-8 (spacious)

**Responsive Grid**
- Container max-widths: max-w-7xl for dashboards, max-w-2xl for forms
- Public reporter form: Single column centered (max-w-2xl mx-auto) for focus
- Admin dashboard: Multi-column grid (grid-cols-1 md:grid-cols-3) for data density
- Report cards: grid-cols-1 lg:grid-cols-2 for scanning efficiency

**Layout Principles**
- Public interface: Generous whitespace, single-column focus, minimal distractions
- Admin interface: Information density balanced with breathing room, multi-column data tables

### D. Component Library

**Navigation**
- Public: Minimal header with logo + language selector, no navigation distractions
- Admin: Left sidebar navigation (fixed, icons + labels), persistent access to key sections (Reports, Recipients, Settings, Audit Log)
- Breadcrumbs: For admin multi-level navigation only

**Forms (Critical for Reporter Experience)**
- Input fields: Large touch targets (min-h-12), clear labels above inputs, persistent helper text below
- Textareas: Generous size for report content (min-h-40), character count display
- File upload: Drag-and-drop zone with clear file size/type limits, progress indicators, file preview list
- Buttons: Primary (filled, high contrast), Secondary (outline), size-lg for main CTAs
- Form sections: Clearly separated with borders/spacing, numbered steps if multi-part

**Data Display (Admin Focus)**
- Report cards: Compact but scannable - status badge, timestamp, excerpt, action buttons
- Tables: Sortable headers, alternating row backgrounds, hover states, inline actions
- Status badges: Color-coded (new: blue, in-progress: amber, closed: gray, urgent: red) with icons
- Timeline/Activity feed: Chronological list with timestamps, actor, action description

**Modals & Overlays**
- Report detail modal: Full-screen or large centered modal for reading encrypted content
- Confirmation dialogs: For destructive actions (delete report, close case)
- Toast notifications: Top-right corner, auto-dismiss for success, persistent for errors

**Security-Specific Components**
- Token display: Large monospace text with one-click copy button, clear "save this now" warning
- Encryption status indicator: Visible badge showing if content is encrypted, who can decrypt
- PGP key display: Textarea with recipient public key, fingerprint verification

### E. Visual Patterns

**Reporter Interface**
- Hero section: Simple centered layout with clear title "Submit a Secure Report", subtitle explaining anonymity guarantees, no distracting imagery
- Progress indicator: If multi-step form, show clear step progress (Step 1 of 3)
- Reassurance messaging: Persistent security/privacy indicators ("Your report is encrypted", "No IP addresses logged")

**Admin Dashboard**
- Stats overview: Row of metric cards (Total Reports, New, In Progress, Closed) with numbers and trend indicators
- Report list: Filterable/searchable table or card grid with key info visible at glance
- Detail view: Two-column layout (report content left, metadata/actions sidebar right)

**Trust Indicators**
- Security badges: Small icons/text indicating encryption status, Tor compatibility
- Audit trail: Visible timestamp and actor for every action on a report
- No stock photos of people - use abstract illustrations or icons if imagery needed

## Images

This platform should minimize imagery to maintain focus on functionality and trust:

**When to Use Images:**
- Admin dashboard: Small avatar placeholders for recipient profiles (generic icons, not photos)
- Empty states: Simple illustrations for "no reports yet" or "no results found"
- Help/documentation: Diagrams explaining encryption flow, submission process

**Avoid:**
- Hero images on reporter submission form (conveys marketing, not trust)
- Decorative backgrounds or patterns
- Stock photography
- Any imagery that suggests surveillance or fear

**Icon Strategy:**
- Use Heroicons (outline style) for clean, professional iconography
- Icons for: report status, file types, actions (view, download, delete), navigation items
- Consistent 20px or 24px sizing

## Accessibility & Dark Mode

- Implement comprehensive dark mode with consistent color application across all inputs, forms, and text fields
- Ensure all interactive elements have visible focus states (ring-2 ring-blue-500)
- Use ARIA labels for icon-only buttons
- Keyboard navigation must work perfectly for entire admin workflow
- Screen reader announcements for status changes, file uploads, form errors

## Animations

- Minimal and purposeful only: loading spinners, toast slide-ins, modal fade-ins
- No decorative transitions, scroll effects, or attention-grabbing animations
- Fast transitions (duration-150 to duration-200) for professional feel

---

**Design Philosophy**: This platform must feel like a secure vault, not a marketing website. Prioritize clarity, accessibility, and trust signals over visual creativity. Every pixel should reinforce that submissions are safe, anonymous, and taken seriously.