# 🚀 Quick Start Guide

## Installation (3 Steps)

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   ```
   http://localhost:5173
   ```

That's it! Your portfolio dashboard is now running.

---

## 📝 Customize Your Portfolio (5 Minutes)

### Step 1: Update Your Name
**File**: `src/pages/LandingPage.jsx` (Line 42)

```jsx
<span className="bg-gradient-to-r from-[#5A5DF0] to-[#F48AFF] text-transparent bg-clip-text">
  Your Name Here  // ← Change this
</span>
```

### Step 2: Update Social Links
**File**: `src/components/ui/SocialIcons.jsx` (Lines 5-17)

```javascript
const socialLinks = [
  {
    id: 'github',
    icon: Github,
    label: 'GitHub',
    url: 'https://github.com/YOUR_USERNAME',  // ← Change this
  },
  {
    id: 'linkedin',
    icon: Linkedin,
    label: 'LinkedIn',
    url: 'https://linkedin.com/in/YOUR_USERNAME',  // ← Change this
  },
  {
    id: 'email',
    icon: Mail,
    label: 'Email',
    url: 'mailto:YOUR_EMAIL@example.com',  // ← Change this
  },
];
```

### Step 3: Add Your Skills
**File**: `src/data/skills.json`

Replace the sample data with your own skills:

```json
[
  {
    "id": 1,
    "title": "Your Skill Name",
    "category": "Category (e.g., Frontend, Backend)",
    "start": "2020",
    "end": "2025",
    "level": 90,
    "description": "Describe your expertise...",
    "tools": ["Tool1", "Tool2", "Tool3"],
    "link": ""
  }
]
```

**Important**: 
- Each item needs a unique `id`
- `level` is 0-100 (shown on charts)
- `start` and `end` can be just years ("2020") or dates ("2023-06")

### Step 4: Add Your Projects
**File**: `src/data/projects.json`

```json
[
  {
    "id": 1,
    "title": "Project Name",
    "category": "Full Stack / Frontend / etc",
    "start": "2023-01",
    "end": "2024-03",
    "level": 95,
    "description": "What you built and why...",
    "tools": ["React", "Node.js", "MongoDB"],
    "link": "https://github.com/yourname/project",
    "demoLink": "https://your-demo.com",
    "metrics": {
      "users": "10,000+",
      "performance": "98",
      "uptime": "99.9%"
    }
  }
]
```

### Step 5: Add Your Education
**File**: `src/data/education.json`

```json
[
  {
    "id": 1,
    "title": "B.Tech in Computer Science",
    "institution": "Your University",
    "category": "Degree",
    "start": "2019",
    "end": "2023",
    "level": 88,
    "description": "Your degree details, specialization, GPA...",
    "tools": ["Python", "Java", "Algorithms"],
    "link": "",
    "achievements": [
      "Dean's List",
      "Best Project Award"
    ]
  }
]
```

### Step 6: Add Your Experience
**File**: `src/data/experience.json`

```json
[
  {
    "id": 1,
    "title": "Senior Frontend Engineer",
    "company": "Company Name",
    "category": "Full-time",
    "start": "2023-06",
    "end": "2025-11",
    "level": 95,
    "description": "What you do at this role...",
    "tools": ["React", "TypeScript", "AWS"],
    "link": "https://company.com",
    "responsibilities": [
      "Lead team of 5 engineers",
      "Architected new platform"
    ],
    "achievements": [
      "Promoted in 8 months",
      "Reduced load time by 60%"
    ]
  }
]
```

---

## 🎨 Customize Colors (Optional)

**File**: `tailwind.config.js` (Lines 11-21)

```javascript
colors: {
  primary: {
    DEFAULT: "#5A5DF0",  // ← Your brand color
    hover: "#4A4BD9",
  },
  accent: "#F48AFF",     // ← Accent color
  surface: "#F8FAFF",    // ← Background color
}
```

---

## 🏗️ Build for Production

When you're ready to deploy:

```bash
npm run build
```

This creates a `dist` folder with optimized files ready to deploy to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

---

## 💡 Tips

1. **Test locally first**: Make sure `npm run dev` works before building
2. **Keep IDs unique**: Each item in your JSON files needs a unique `id`
3. **Level matters**: The `level` field (0-100) determines chart height/size
4. **Use real dates**: Format as "YYYY" or "YYYY-MM" for accurate timeline
5. **Add images later**: You can add profile pictures and project screenshots in the `public` folder

---

## 🆘 Common Issues

**Problem**: Charts not showing  
**Solution**: Check that your JSON files have valid syntax (use JSONLint.com)

**Problem**: Page is blank  
**Solution**: Check browser console for errors, ensure all imports are correct

**Problem**: Styles not working  
**Solution**: Run `npm install` again, restart dev server

---

## 📚 Next Steps

1. ✅ Install and run the project
2. ✅ Update your personal information
3. ✅ Add your data to all 4 JSON files
4. ✅ Customize colors if needed
5. ✅ Test all interactions (click charts, switch types)
6. ✅ Build for production
7. ✅ Deploy to your hosting service

---

## 🎉 You're Done!

Your modern portfolio dashboard is ready. Share it on:
- LinkedIn
- Twitter
- GitHub README
- Job applications

**Good luck! 🚀**
