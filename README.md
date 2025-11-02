# Portfolio Dashboard - Interactive Chart-Based Resume

A modern, interactive portfolio website built with React.js that displays your Skills, Projects, Education, and Experience in beautiful chart visualizations, similar to stock market analysis dashboards. Features a stunning glassmorphism design theme with smooth animations.

![Portfolio Dashboard](https://via.placeholder.com/800x400?text=Portfolio+Dashboard)

## 🎨 Features

- **Interactive Charts**: Visualize your professional journey with 5 chart types (Area, Bar, Line, Pie, Radar)
- **Glassmorphism Design**: Modern glass UI with backdrop blur effects
- **Smooth Animations**: Powered by Framer Motion for delightful user experience
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile
- **Detail Views**: Click any data point to see comprehensive details
- **Global Chart Switching**: Change all charts simultaneously with one click
- **No Backend Required**: All data stored in local JSON files

## 🛠️ Tech Stack

- **Framework**: React.js 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Animation**: Framer Motion
- **Routing**: React Router v6
- **State Management**: Zustand
- **Icons**: Lucide React

## 📁 Project Structure

```
portfolio/
├── public/
├── src/
│   ├── components/
│   │   ├── charts/
│   │   │   ├── DynamicChart.jsx       # Main chart wrapper with type switching
│   │   │   ├── SkillsChart.jsx        # Skills chart component
│   │   │   ├── ProjectsChart.jsx      # Projects chart component
│   │   │   ├── EducationChart.jsx     # Education chart component
│   │   │   └── ExperienceChart.jsx    # Experience chart component
│   │   └── ui/
│   │       ├── GlassCard.jsx          # Reusable glassmorphism card
│   │       ├── ChartTypeFilter.jsx    # Chart type selector
│   │       └── SocialIcons.jsx        # Social media links
│   ├── data/
│   │   ├── skills.json                # Skills data
│   │   ├── projects.json              # Projects data
│   │   ├── education.json             # Education data
│   │   └── experience.json            # Experience data
│   ├── lib/
│   │   └── utils.js                   # Utility functions
│   ├── pages/
│   │   ├── LandingPage.jsx            # Main dashboard page
│   │   └── DetailPage.jsx             # Detailed view page
│   ├── store/
│   │   └── useStore.js                # Zustand global state
│   ├── App.jsx                        # Main app component with routing
│   ├── main.jsx                       # Entry point
│   └── index.css                      # Global styles
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🚀 Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation Steps

1. **Navigate to the project directory**:
   ```bash
   cd portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   The app will automatically open at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 📝 Customization Guide

### 1. Update Personal Information

**Edit Landing Page Name** (`src/pages/LandingPage.jsx`):
```jsx
<span className="bg-gradient-to-r from-[#5A5DF0] to-[#F48AFF] text-transparent bg-clip-text">
  Your Name Here
</span>
```

**Update Social Links** (`src/components/ui/SocialIcons.jsx`):
```javascript
const socialLinks = [
  {
    id: 'github',
    icon: Github,
    label: 'GitHub',
    url: 'https://github.com/yourusername', // Update this
  },
  // ... update other links
];
```

### 2. Add Your Data

Edit the JSON files in `src/data/` folder:

**Skills** (`src/data/skills.json`):
```json
[
  {
    "id": 1,
    "title": "React.js",
    "category": "Frontend",
    "start": "2020",
    "end": "2025",
    "level": 95,
    "description": "Your description here",
    "tools": ["Tool1", "Tool2"],
    "link": "https://certificate-link.com"
  }
]
```

**Projects** (`src/data/projects.json`):
```json
[
  {
    "id": 1,
    "title": "Project Name",
    "category": "Category",
    "start": "2023-01",
    "end": "2024-03",
    "level": 95,
    "description": "Project description",
    "tools": ["React", "Node.js"],
    "link": "https://github.com/...",
    "demoLink": "https://demo.com",
    "metrics": {
      "users": "10,000+",
      "performance": "98"
    }
  }
]
```

**Education** (`src/data/education.json`):
```json
[
  {
    "id": 1,
    "title": "Degree Name",
    "institution": "University Name",
    "category": "Degree",
    "start": "2019",
    "end": "2023",
    "level": 88,
    "description": "Education details",
    "tools": ["Python", "Java"],
    "link": "https://certificate.com",
    "achievements": [
      "Achievement 1",
      "Achievement 2"
    ]
  }
]
```

**Experience** (`src/data/experience.json`):
```json
[
  {
    "id": 1,
    "title": "Job Title",
    "company": "Company Name",
    "category": "Full-time",
    "start": "2023-06",
    "end": "2025-11",
    "level": 95,
    "description": "Job description",
    "tools": ["React", "TypeScript"],
    "link": "https://company.com",
    "responsibilities": [
      "Responsibility 1",
      "Responsibility 2"
    ],
    "achievements": [
      "Achievement 1",
      "Achievement 2"
    ]
  }
]
```

### 3. Customize Colors

**Edit Tailwind Config** (`tailwind.config.js`):
```javascript
colors: {
  primary: {
    DEFAULT: "#5A5DF0",  // Change primary color
    hover: "#4A4BD9",
  },
  accent: "#F48AFF",     // Change accent color
  surface: "#F8FAFF",    // Change background color
}
```

**Edit CSS Variables** (`src/index.css`):
```css
:root {
  --primary: #5A5DF0;
  --accent: #F48AFF;
  --background: #F8FAFF;
}
```

### 4. Customize Fonts

Update the Google Fonts import in `src/index.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=YourFont:wght@300;400;500;600;700&display=swap');
```

Then update `tailwind.config.js`:
```javascript
fontFamily: {
  heading: ["YourFont", "sans-serif"],
  body: ["YourBodyFont", "sans-serif"],
}
```

## 🎨 Design Theme

### Color Palette
- **Primary**: `#5A5DF0` - Main brand color
- **Accent**: `#F48AFF` - Highlight color
- **Background**: `#F8FAFF` - Page background
- **Text Main**: `#1E1F24` - Primary text
- **Text Secondary**: `#6F7286` - Secondary text

### Glassmorphism Effects
All cards use the following properties:
- Background: `rgba(255, 255, 255, 0.18)`
- Backdrop Filter: `blur(14px)`
- Border: `1px solid rgba(255, 255, 255, 0.35)`
- Shadow: `0 4px 40px rgba(45, 55, 85, 0.08)`

### Typography
- **Headings**: Outfit font family
- **Body**: Inter font family

## 📊 Chart Types

The application supports 5 different chart types that can be switched globally:

1. **Area Chart** - Smooth gradient fills showing progression over time
2. **Bar Chart** - Column-based comparison with color coding
3. **Line Chart** - Clean line graph for trend visualization
4. **Pie Chart** - Percentage-based distribution view
5. **Radar Chart** - Multi-dimensional skill/level visualization

## 🔗 Navigation

- **Landing Page** (`/`) - Dashboard with all four chart categories
- **Detail Pages** (`/detail/:category/:id`) - Detailed view for specific items
  - `/detail/skills/:id`
  - `/detail/projects/:id`
  - `/detail/education/:id`
  - `/detail/experience/:id`

## 💡 Usage Tips

1. **Click on any chart** on the landing page to navigate to the detailed view
2. **Click on data points** in the detail view to update the information panel below
3. **Use the chart type filter** to switch all charts simultaneously
4. **Hover over data points** to see quick tooltips with basic information

## 🎯 Key Features Explained

### Global State Management
Uses Zustand for lightweight state management:
- `selectedChartType` - Currently active chart visualization type
- `selectedDetailItem` - Currently viewed detail item
- `activeCategory` - Active category in detail view

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Grid layout adjusts from 1 column (mobile) to 2 columns (desktop)

### Animations
- Page transitions with Framer Motion
- Hover effects on cards and buttons
- Stagger animations for grid items
- Chart data transition animations

## 🐛 Troubleshooting

### Charts not displaying
- Ensure data files exist in `src/data/` folder
- Check that JSON files have valid syntax
- Verify that each item has required fields: `id`, `title`, `start`, `end`, `level`

### Build errors
- Run `npm install` to ensure all dependencies are installed
- Clear cache: `rm -rf node_modules package-lock.json && npm install`
- Check Node.js version: `node --version` (should be v16+)

### Styling issues
- Ensure Tailwind CSS is properly configured
- Check that `index.css` is imported in `main.jsx`
- Verify PostCSS configuration exists

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Credits

- **Charts**: [Recharts](https://recharts.org/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)

## 📧 Contact

For questions or suggestions, feel free to reach out:
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Name](https://linkedin.com/in/yourusername)
- Email: your.email@example.com

---

**Built with ❤️ using React.js and modern web technologies**
