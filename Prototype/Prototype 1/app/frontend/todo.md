# Skillectra - Intelligent Placement Preparation Dashboard

## Design Guidelines

### Design References
- **Linear.app**: Clean dashboard aesthetic, dark sidebar navigation
- **Vercel Dashboard**: Modern metrics display, clean typography
- **Notion**: Card-based layouts, smooth interactions
- **Style**: Modern Dark + Purple Accent + Glassmorphism

### Color Palette
- Primary Background: #0F0B1A (Deep Purple-Black)
- Secondary Background: #1A1333 (Dark Purple)
- Card Background: #221B38 (Muted Purple)
- Accent Primary: #8B5CF6 (Vivid Purple)
- Accent Secondary: #06D6A0 (Emerald Green)
- Accent Warning: #FFB800 (Amber)
- Accent Danger: #EF4444 (Red)
- Accent Blue: #3B82F6 (Blue)
- Text Primary: #FFFFFF
- Text Secondary: #A78BFA (Light Purple)
- Text Muted: #6B7280 (Gray)
- Border: #2D2547

### Typography
- Font Family: Inter (sans-serif)
- Heading1: Inter 700, 48px
- Heading2: Inter 600, 36px
- Heading3: Inter 600, 24px
- Body: Inter 400, 16px
- Small: Inter 400, 14px

### Key Component Styles
- **Buttons**: Purple gradient (#8B5CF6 → #6D28D9), white text, 8px rounded, hover: brighten
- **Cards**: Glassmorphism with bg-opacity, border subtle purple, 16px rounded
- **Charts**: Purple/green/blue color scheme
- **Navigation**: Dark sidebar with purple active indicators
- **Inputs**: Dark bg with purple focus border

### Layout
- Sidebar: 260px fixed left (dashboard pages)
- Main content: Fluid with max-width
- Card grid: 24px gaps
- Section padding: 64px vertical

### Images to Generate
1. **hero-dashboard-preview.jpg** - A modern dark-themed dashboard interface mockup showing charts, scores, and analytics on a laptop screen, purple accent colors, professional tech feel (Style: 3d, 1024x576)
2. **hero-student-success.jpg** - A confident young professional in business attire celebrating success, modern office background, warm lighting, diverse representation (Style: photorealistic, 1024x576)
3. **feature-resume-ai.jpg** - Abstract AI neural network visualization with document/resume icons, purple and blue glowing nodes connected by lines, dark background (Style: 3d, 1024x1024)
4. **feature-interview-analytics.jpg** - Abstract data visualization with bar charts and performance metrics floating in 3D space, purple and green glow, dark background (Style: 3d, 1024x1024)

---

## Development Tasks

### Files to Create (8 files max)
1. **src/pages/Index.tsx** - Hero landing page (all landing sections)
2. **src/pages/Login.tsx** - Login page
3. **src/pages/Dashboard.tsx** - Main career readiness dashboard
4. **src/pages/ResumeBuilder.tsx** - Resume builder with preview
5. **src/pages/Internships.tsx** - Internship listings with filters
6. **src/pages/Applications.tsx** - Kanban application tracker
7. **src/pages/SkillGap.tsx** - Skill gap analysis with radar chart
8. **src/components/DashboardLayout.tsx** - Shared sidebar layout for dashboard pages

### Routes
- / → Landing page
- /login → Login page
- /dashboard → Career Readiness Dashboard
- /resume → Resume Builder
- /internships → Internship Listings
- /applications → Application Tracker
- /skills → Skill Gap Analysis