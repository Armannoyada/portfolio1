# Portfolio Dashboard - Project Overview

## 📦 Complete File Structure

```
portfolio/
│
├── public/                          # Static assets
│
├── src/
│   ├── components/
│   │   ├── charts/
│   │   │   ├── DynamicChart.jsx     # Smart chart wrapper that switches between types
│   │   │   ├── SkillsChart.jsx      # Skills visualization component
│   │   │   ├── ProjectsChart.jsx    # Projects visualization component
│   │   │   ├── EducationChart.jsx   # Education visualization component
│   │   │   └── ExperienceChart.jsx  # Experience visualization component
│   │   │
│   │   └── ui/
│   │       ├── GlassCard.jsx        # Reusable glassmorphism card component
│   │       ├── ChartTypeFilter.jsx  # Global chart type selector
│   │       └── SocialIcons.jsx      # Social media icon links
│   │
│   ├── data/
│   │   ├── skills.json              # Your skills data (8 items included)
│   │   ├── projects.json            # Your projects data (6 items included)
│   │   ├── education.json           # Your education data (6 items included)
│   │   └── experience.json          # Your experience data (5 items included)
│   │
│   ├── lib/
│   │   └── utils.js                 # Utility functions (cn, parseYear, formatDateRange, etc.)
│   │
│   ├── pages/
│   │   ├── LandingPage.jsx          # Main dashboard with 2x2 grid of charts
│   │   └── DetailPage.jsx           # Detailed view with full-width chart + detail panel
│   │
│   ├── store/
│   │   └── useStore.js              # Zustand global state (chart type, selected item)
│   │
│   ├── App.jsx                      # Main app with React Router setup
│   ├── main.jsx                     # React entry point
│   └── index.css                    # Global styles + glassmorphism theme
│
├── index.html                       # HTML template
├── package.json                     # Dependencies and scripts
├── vite.config.js                   # Vite configuration
├── tailwind.config.js               # Tailwind CSS configuration
├── postcss.config.js                # PostCSS configuration
├── .eslintrc.cjs                    # ESLint configuration
├── .gitignore                       # Git ignore rules
└── README.md                        # Comprehensive documentation

```

## 🎯 Component Responsibilities

### Pages

**LandingPage.jsx**
- Displays your name with gradient text
- Shows social icons (GitHub, LinkedIn, Email)
- Chart type filter for global switching
- 2x2 grid of all four chart categories
- Smooth animations on page load
- Navigation to detail pages on chart click

**DetailPage.jsx**
- Full-width chart for selected category
- Interactive detail panel that updates on data point click
- Shows comprehensive information:
  - Title, company/institution
  - Date range
  - Level/proficiency
  - Description
  - Tools/technologies used
  - Achievements (education/experience)
  - Responsibilities (experience)
  - Metrics (projects)
  - Links to certificates/demos

### Charts

**DynamicChart.jsx**
- Central chart component that renders different chart types
- Supports: Area, Bar, Line, Pie, Radar
- Handles click events to navigate or update detail
- Custom tooltip styling
- Gradient fills and color coding
- Responsive container

**Individual Chart Components**
- SkillsChart.jsx
- ProjectsChart.jsx
- EducationChart.jsx
- ExperienceChart.jsx

Each wraps DynamicChart with:
- Category-specific icon
- Title and description
- Data from respective JSON file

### UI Components

**GlassCard.jsx**
- Reusable glassmorphism-styled card
- Optional hover animation
- Optional click handler
- Consistent styling across app

**ChartTypeFilter.jsx**
- Five buttons for chart types (Area, Bar, Line, Pie, Radar)
- Updates global state via Zustand
- Active state styling with gradient
- Icons for each chart type

**SocialIcons.jsx**
- GitHub, LinkedIn, Email links
- Hover animations
- Glassmorphism button style

## 🗂️ Data Structure

All JSON files follow this pattern:

```javascript
{
  "id": number,              // Unique identifier
  "title": string,           // Main title
  "category": string,        // Optional category/type
  "start": string,           // Start year or date (e.g., "2020" or "2023-06")
  "end": string,             // End year, date, or "2025" for present
  "level": number,           // Proficiency/weight (0-100)
  "description": string,     // Detailed description
  "tools": string[],         // Array of technologies/tools
  "link": string,            // Optional external link
  
  // Project-specific
  "demoLink": string,        // Live demo URL
  "metrics": object,         // Key metrics
  
  // Education-specific
  "institution": string,     // School/platform name
  "achievements": string[],  // List of achievements
  
  // Experience-specific
  "company": string,         // Company name
  "responsibilities": string[],
  "achievements": string[]
}
```

## 🎨 Styling System

### Glassmorphism Tokens

```css
background: rgba(255, 255, 255, 0.18);
backdrop-filter: blur(14px);
border: 1px solid rgba(255, 255, 255, 0.35);
box-shadow: 0 4px 40px rgba(45, 55, 85, 0.08);
border-radius: 18px;
```

### Tailwind Classes Used

- `bg-white/20` - Semi-transparent white background
- `backdrop-blur-md` - 14px blur effect
- `border-white/40` - 40% opacity white border
- `shadow-glass` - Custom glass shadow
- `rounded-xl` - 18px border radius

### Color Variables

```javascript
primary: "#5A5DF0"        // Main purple
primary-hover: "#4A4BD9"  // Darker purple
accent: "#F48AFF"         // Pink accent
surface: "#F8FAFF"        // Light blue-white background
text-main: "#1E1F24"      // Dark text
text-secondary: "#6F7286" // Gray text
```

## 🔄 State Management (Zustand)

```javascript
{
  selectedChartType: 'area' | 'bar' | 'line' | 'pie' | 'radar',
  setChartType: (type) => void,
  
  selectedDetailItem: object | null,
  setSelectedDetailItem: (item) => void,
  
  activeCategory: 'skills' | 'projects' | 'education' | 'experience' | null,
  setActiveCategory: (category) => void
}
```

## 🛣️ Routing

```
/ 
  └─ LandingPage

/detail/:category/:id
  ├─ /detail/skills/1
  ├─ /detail/projects/2
  ├─ /detail/education/3
  └─ /detail/experience/1
```

## 📦 Key Dependencies

```json
{
  "react": "^18.2.0",
  "react-router-dom": "^6.20.0",
  "zustand": "^4.4.7",
  "recharts": "^2.10.3",
  "framer-motion": "^10.16.16",
  "lucide-react": "^0.295.0",
  "tailwindcss": "^3.3.6"
}
```

## 🚀 NPM Scripts

```bash
npm run dev      # Start development server (Vite)
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (1 column grid)
- **Tablet**: 640px - 1024px (1-2 column grid)
- **Desktop**: > 1024px (2 column grid)

## ✨ Animation Patterns

**Page Entrance**
- Container: Stagger children with 0.1s delay
- Items: Fade in from bottom (y: 20 → 0)
- Duration: 0.5s

**Hover Effects**
- Cards: Scale 1.02, translateY -4px
- Buttons: Scale 1.05
- Duration: 0.2s

**Chart Type Switch**
- Buttons: Scale 1.05 on hover, 0.95 on click
- Gradient background for active state

## 🎯 Key Features

✅ No backend required - all data in JSON  
✅ 5 chart types with global switching  
✅ Glassmorphism design throughout  
✅ Smooth Framer Motion animations  
✅ Click any data point for details  
✅ Fully responsive layout  
✅ Production-ready code  
✅ Comprehensive documentation  

---

**All files are complete and ready to use!**
