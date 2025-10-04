# GitHub README Generator - Design Guidelines

## Design Approach: Reference-Based (GitHub + Linear + Notion)

**Rationale**: This tool creates visual outputs for GitHub, so it should reflect GitHub's aesthetic while providing a modern, polished creation experience inspired by productivity tools like Linear and Notion.

**Key Design Principles**:
- GitHub-native aesthetics with elevated interactivity
- Instant visual feedback and live preview
- Smooth, professional workflows without unnecessary decoration
- Dark-first design matching developer preferences

---

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary)**
- **Background**: Deep charcoal 220 15% 8% 
- **Surface**: Elevated gray 220 15% 12%
- **Primary Accent**: GitHub blue 210 100% 60%
- **Secondary Accent**: Vibrant purple 265 85% 65%
- **Text Primary**: Near white 0 0% 95%
- **Text Secondary**: Muted gray 0 0% 65%
- **Success**: Green 142 71% 45%
- **Border**: Subtle gray 220 15% 20%

**Light Mode (Optional toggle)**
- **Background**: Clean white 0 0% 100%
- **Surface**: Light gray 220 15% 97%
- **Same accent colors as dark mode**

### B. Typography

**Font Stack**: Inter (Google Fonts) for UI, JetBrains Mono for code preview
- **Hero/Headers**: 32px bold (text-3xl font-bold)
- **Section Titles**: 20px semibold (text-xl font-semibold)
- **Body Text**: 16px regular (text-base)
- **Form Labels**: 14px medium (text-sm font-medium)
- **Code Preview**: 14px mono (font-mono text-sm)

### C. Layout System

**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16 (consistent rhythm)
- **Container**: max-w-screen-2xl mx-auto px-6
- **Section Padding**: py-12 on mobile, py-16 on desktop
- **Component Gaps**: gap-6 for forms, gap-8 for sections

**Grid Structure**:
- Desktop: 60/40 split (form left, preview right) using grid grid-cols-5
- Tablet: Stacked with preview collapsible
- Mobile: Single column, preview accessible via bottom sheet

### D. Component Library

**Form Components**:
- Input Fields: Rounded borders (rounded-lg), focus ring in primary blue, subtle background elevation
- Text Areas: Auto-expanding for bio/descriptions
- Checkbox Groups: Visual tech stack selector with icon badges
- Theme Picker: Card-based selection showing live preview thumbnails
- Section Dividers: Subtle gradient lines (h-px bg-gradient-to-r)

**Preview Panel**:
- Fixed right panel on desktop (sticky top-20)
- Rendered markdown preview with GitHub styling
- Live GitHub stats card previews using actual API endpoints
- Dark/light mode toggle for preview testing

**Interactive Elements**:
- Copy Button: Primary blue with success state animation (checkmark)
- Download Button: Outlined secondary with download icon
- Theme Cards: Hover lift effect (hover:-translate-y-1)
- Badge Selector: Multi-select chips with checkmark indicators

**Navigation/Progress**:
- Top sticky header with subtle blur backdrop
- Progress indicator showing completion (if multi-step)
- Step navigation pills (About → Stack → Projects → Links → Preview)

### E. Interaction & Animation

**Micro-interactions** (subtle, purposeful):
- Input focus: Smooth border color transition (transition-colors duration-200)
- Copy success: Brief scale pulse and color change
- Preview updates: Fade transition when content changes (transition-opacity)
- Theme selection: Gentle highlight glow
- NO excessive animations - prioritize clarity

**Transitions**:
- Form field changes trigger instant preview updates
- Smooth scroll to preview when mobile users edit
- Skeleton loading states for GitHub API previews

---

## Feature-Specific Design

### Multi-Step Form Experience
- **Step 1 (About)**: Name, username, bio, current project, fun fact
- **Step 2 (Tech Stack)**: Visual badge selector with search/filter
- **Step 3 (Projects)**: Dynamic fields for repo name, description, tech tags
- **Step 4 (Social Links)**: Icon-based inputs for LinkedIn, Twitter, Portfolio, etc.
- **Step 5 (Customize)**: Theme picker, optional elements (quote, visitor counter, typing animation)

### Live Preview Panel
- Real-time markdown rendering
- Actual GitHub stats cards (using user's input username)
- Theme preview switcher
- Scroll sync: preview scrolls to edited section
- Mobile: Bottom sheet or modal preview

### Theme Selector
- Grid of theme cards (3 columns on desktop)
- Each card shows miniature stats preview
- Popular themes: tokyonight, dracula, radical, merko, gruvbox, onedark
- Selected state: Blue border + subtle glow

### Tech Stack Selector
- Categorized sections: Design, Frontend, Backend, Tools
- Visual badges using skillicons.dev or shields.io
- Search bar for quick access
- Selected items appear as dismissible chips below
- Maximum of 10-15 selections (prevent clutter)

---

## Images Section

**No Hero Image Required** - This is a tool-focused app, not a marketing landing page. Instead:
- **Brand Header**: Clean logo + tagline "Create stunning GitHub profiles in minutes" with subtle gradient background
- **Preview Showcase**: Embedded GitHub stats cards serve as visual elements
- **Tech Badges**: Visual skill icons act as decorative and functional elements
- **Theme Thumbnails**: Miniature previews of different GitHub stats themes provide visual variety

---

## Layout Specifications

**Desktop Experience** (≥1024px):
```
┌─────────────────────────────────────┐
│  Header: Logo + CTA                 │
├─────────────┬───────────────────────┤
│             │                       │
│   Form      │    Live Preview       │
│   Panel     │    (Sticky)           │
│             │                       │
│  [Inputs]   │   [Rendered README]   │
│             │                       │
│  [Buttons]  │   [Copy/Download]     │
│             │                       │
└─────────────┴───────────────────────┘
```

**Mobile Experience** (< 768px):
- Stacked form sections
- Floating preview button (bottom-right)
- Full-screen preview modal
- Sticky copy/download bar at bottom

---

## Critical UX Patterns

**Instant Feedback**:
- As user types username, preview shows actual GitHub stats
- Badge selections immediately appear in preview
- Theme changes update all preview cards

**Smart Defaults**:
- Pre-filled example data (grayed out, replaceable)
- Recommended theme: tokyonight
- Essential sections enabled by default

**Export Options**:
- Copy Markdown: Primary action, one-click
- Download README.md: Secondary button
- Clear success confirmation with "Copied!" message

**Error Handling**:
- Invalid username: Show warning, but allow continuation
- Missing fields: Highlight required inputs with red border
- API failures: Graceful degradation to placeholder cards

---

## Accessibility & Polish

- Form labels with proper semantic HTML
- Keyboard navigation for all interactive elements
- Focus states clearly visible (2px blue ring)
- Preview text maintains 4.5:1 contrast ratio
- Loading states for GitHub API calls (skeleton screens)
- Mobile touch targets minimum 44px
- Consistent dark mode throughout (no jarring white backgrounds)