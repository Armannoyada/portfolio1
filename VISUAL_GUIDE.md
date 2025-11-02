# 🎨 Visual Design Guide

## Landing Page Layout

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                        Arman Noyada                          │
│          Senior Frontend Engineer & UI/UX Designer          │
│                                                             │
│               [GitHub] [LinkedIn] [Email]                   │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Chart Type: [Area] [Bar] [Line] [Pie] [Radar]            │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────────┐  ┌─────────────────────┐         │
│  │   Skills Chart      │  │  Projects Chart     │         │
│  │ ┌───────────────┐   │  │ ┌───────────────┐   │         │
│  │ │               │   │  │ │               │   │         │
│  │ │   [Chart]     │   │  │ │   [Chart]     │   │         │
│  │ │               │   │  │ │               │   │         │
│  │ └───────────────┘   │  │ └───────────────┘   │         │
│  └─────────────────────┘  └─────────────────────┘         │
│                                                             │
│  ┌─────────────────────┐  ┌─────────────────────┐         │
│  │ Education Chart     │  │ Experience Chart    │         │
│  │ ┌───────────────┐   │  │ ┌───────────────┐   │         │
│  │ │               │   │  │ │               │   │         │
│  │ │   [Chart]     │   │  │ │   [Chart]     │   │         │
│  │ │               │   │  │ │               │   │         │
│  │ └───────────────┘   │  │ └───────────────┘   │         │
│  └─────────────────────┘  └─────────────────────┘         │
│                                                             │
│       Click on any data point to view details              │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Detail Page Layout

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  [← Back to Dashboard]                                      │
│                                                             │
│  Skills Overview                                            │
│  Click on any data point to view detailed information       │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │                                                         │ │
│  │                  FULL WIDTH CHART                       │ │
│  │                   (Height: 400px)                       │ │
│  │                                                         │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                                                      │   │
│  │  React.js                            Level 95       │   │
│  │  Frontend                            [Frontend]     │   │
│  │  📅 2020 - 2025                                     │   │
│  │                                                      │   │
│  │  Description                                         │   │
│  │  Expert-level proficiency in building modern...     │   │
│  │                                                      │   │
│  │  Tools & Technologies                                │   │
│  │  [React Router] [Redux] [Zustand] [React Query]    │   │
│  │  [Next.js]                                          │   │
│  │                                                      │   │
│  │  [View Certificate / Repository →]                  │   │
│  │                                                      │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Color Scheme Visual

```
┌─────────────────────────────────────────────────────────────┐
│                      Color Palette                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ███████  Primary Color                                     │
│  #5A5DF0  Used for: Buttons, icons, highlights            │
│                                                             │
│  ███████  Accent Color                                      │
│  #F48AFF  Used for: Gradients, hover states               │
│                                                             │
│  ░░░░░░░  Background Color                                  │
│  #F8FAFF  Used for: Page background                       │
│                                                             │
│  ▒▒▒▒▒▒▒  Glass Surface                                     │
│  rgba(255,255,255,0.18) + blur(14px)                      │
│  Used for: All cards, panels, buttons                      │
│                                                             │
│  ███████  Text Main                                         │
│  #1E1F24  Used for: Headings, titles                      │
│                                                             │
│  ███████  Text Secondary                                    │
│  #6F7286  Used for: Body text, descriptions               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Chart Type Examples

```
┌──────────────────────────────────────────────────────────────┐
│                     AREA CHART                               │
│                                                              │
│  100│                           ╱╲                          │
│     │                    ╱╲    ╱  ╲                         │
│   80│           ╱╲      ╱  ╲  ╱    ╲                        │
│     │          ╱  ╲    ╱    ╲╱      ╲                       │
│   60│      ╱╲ ╱    ╲  ╱              ╲                      │
│     │     ╱  ╲      ╲╱                ╲                     │
│   40│   ╱     ╲                        ╲                    │
│     │  ╱       ╲                        ╲                   │
│   20│ ╱         ╲                        ╲                  │
│     │╱           ╲                        ╲                 │
│    0└──────────────────────────────────────────────────     │
│      2019  2020  2021  2022  2023  2024  2025              │
│                                                              │
│      Gradient fill from Primary to Accent                   │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│                     BAR CHART                                │
│                                                              │
│  100│                                                        │
│     │                                                        │
│   80│    ██              ██                                 │
│     │    ██      ██      ██      ██                         │
│   60│    ██      ██      ██      ██      ██                 │
│     │    ██      ██      ██      ██      ██                 │
│   40│    ██      ██      ██      ██      ██      ██         │
│     │    ██      ██      ██      ██      ██      ██         │
│   20│    ██      ██      ██      ██      ██      ██         │
│     │    ██      ██      ██      ██      ██      ██         │
│    0└──────────────────────────────────────────────────     │
│      2019  2020  2021  2022  2023  2024  2025              │
│                                                              │
│      Each bar with different color from palette             │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│                     RADAR CHART                              │
│                                                              │
│                         React                                │
│                           •                                  │
│                     ┌─────┼─────┐                           │
│            Node.js  │     │     │  TypeScript                │
│                  •──┼─────•─────┼──•                         │
│                  │  │     │     │  │                         │
│                  ├──┼─────┼─────┼──┤                         │
│                  │  │     │     │  │                         │
│                  │  │     •     │  │                         │
│                  │  └───────────┘  │                         │
│                  •─────────────────•                         │
│              Design              AWS                         │
│                                                              │
│      Pentagon shape with semi-transparent fill              │
└──────────────────────────────────────────────────────────────┘
```

## Glassmorphism Effect Visual

```
┌─────────────────────────────────────────────────────────────┐
│                  GLASSMORPHISM CARD                         │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒│   │
│  │▒▒  ┌───────────────────────────────────────┐  ▒▒▒▒▒│   │
│  │▒▒  │                                       │  ▒▒▒▒▒│   │
│  │▒▒  │    CONTENT INSIDE GLASS CARD          │  ▒▒▒▒▒│   │
│  │▒▒  │                                       │  ▒▒▒▒▒│   │
│  │▒▒  │    • Semi-transparent background      │  ▒▒▒▒▒│   │
│  │▒▒  │    • 14px blur effect                 │  ▒▒▒▒▒│   │
│  │▒▒  │    • White border with opacity        │  ▒▒▒▒▒│   │
│  │▒▒  │    • Soft shadow                      │  ▒▒▒▒▒│   │
│  │▒▒  │    • 18px border radius               │  ▒▒▒▒▒│   │
│  │▒▒  │                                       │  ▒▒▒▒▒│   │
│  │▒▒  └───────────────────────────────────────┘  ▒▒▒▒▒│   │
│  │▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒│   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ▒ = Blurred background showing through                    │
│  █ = White border with 35% opacity                         │
│  □ = Content area                                          │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Interaction Flow

```
┌────────────────────────────────────────────────────────────┐
│                    USER INTERACTIONS                        │
└────────────────────────────────────────────────────────────┘

LANDING PAGE
    │
    ├─→ Hover on Chart Card
    │   └─→ Card scales up (1.02) and lifts (-4px)
    │
    ├─→ Click Chart Type Button
    │   └─→ ALL 4 charts change type globally
    │
    ├─→ Click on Social Icon
    │   └─→ Opens link in new tab
    │
    └─→ Click on Chart/Data Point
        └─→ Navigate to Detail Page for that category


DETAIL PAGE
    │
    ├─→ Click Back Button
    │   └─→ Return to Landing Page
    │
    ├─→ Click on Chart Data Point
    │   └─→ Update detail panel below with item info
    │
    └─→ Click External Link
        └─→ Open certificate/demo in new tab
```

## Component Hierarchy

```
App
 │
 ├─── LandingPage
 │     │
 │     ├─── SocialIcons
 │     │
 │     ├─── GlassCard (Chart Filter Container)
 │     │     └─── ChartTypeFilter
 │     │
 │     └─── Grid (2x2)
 │           ├─── SkillsChart
 │           │     └─── GlassCard
 │           │           └─── DynamicChart
 │           │
 │           ├─── ProjectsChart
 │           │     └─── GlassCard
 │           │           └─── DynamicChart
 │           │
 │           ├─── EducationChart
 │           │     └─── GlassCard
 │           │           └─── DynamicChart
 │           │
 │           └─── ExperienceChart
 │                 └─── GlassCard
 │                       └─── DynamicChart
 │
 └─── DetailPage
       │
       ├─── Back Button
       │
       ├─── Category Chart (Full Width)
       │     └─── DynamicChart
       │
       └─── Detail Panel
             └─── GlassCard
                   ├─── Title & Meta
                   ├─── Description
                   ├─── Tools
                   ├─── Achievements/Metrics
                   └─── External Links
```

## Typography Scale

```
┌────────────────────────────────────────────────────────────┐
│                    TYPOGRAPHY GUIDE                         │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  Arman Noyada                      ← h1: 58px, Outfit 700  │
│                                                            │
│  Skills Overview                  ← h2: 44px, Outfit 600  │
│                                                            │
│  React.js                         ← h3: 28px, Outfit 600  │
│                                                            │
│  Senior Frontend Engineer         ← p:  16px, Inter 400   │
│                                                            │
│  2020 - 2025                      ← small: 14px, Inter 300│
│                                                            │
└────────────────────────────────────────────────────────────┘
```

## Responsive Breakpoints

```
Mobile (< 640px)
┌─────────────┐
│   Header    │
│             │
├─────────────┤
│  Chart      │
│  Filter     │
├─────────────┤
│   Skills    │
├─────────────┤
│  Projects   │
├─────────────┤
│  Education  │
├─────────────┤
│ Experience  │
└─────────────┘
Single column


Tablet (640px - 1024px)
┌───────────────────────┐
│       Header          │
│                       │
├───────────────────────┤
│    Chart Filter       │
├───────────────────────┤
│  Skills  │  Projects  │
├───────────────────────┤
│Education │ Experience │
└───────────────────────┘
2 columns


Desktop (> 1024px)
┌─────────────────────────────────┐
│          Header                 │
│                                 │
├─────────────────────────────────┤
│       Chart Filter              │
├─────────────────────────────────┤
│  Skills    │    Projects        │
│            │                    │
├────────────┼────────────────────┤
│ Education  │   Experience       │
│            │                    │
└─────────────────────────────────┘
2 columns with more space
```

---

This visual guide helps you understand the layout and design of your portfolio dashboard!
