# GEMINI.md — TABOO Esports Refactor Guide

This document defines how Gemini Code Assist must understand, analyze and refactor the TABOO Esports website.

Gemini must follow this file as the **source of truth** for UI, UX, architecture direction and refactor strategy.

---

# 1. PROJECT OVERVIEW

Project: TABOO / TABOO Esports  
Type: Esports organization platform  
Architecture: Public Website + Private Player Space  
Goal: Elite cyber-tech noir esports platform with glitch identity

The website must feel like:

- restricted terminal
- elite organization
- silent competitive team
- cyber noir UI
- glitch controlled aesthetic

Not:

- marketing website
- startup landing
- generic esports template
- colorful gaming UI

---

# 2. BRAND CONCEPT — THE GLITCH

TABOO represents:

- the anomaly
- silent elite team
- family over ELO
- precision over ego
- disruption over meta

Core Values:

Loyalty — The Family  
Precision — The Blade  
Disruption — The Glitch  
Silence — The Shadow

UI must visually reflect these values.

---

# 3. COLOR SYSTEM

Primary Colors

Obsidian Black  
#050505  
Usage: backgrounds, base UI  

Toxic Green  
#39FF14  
Usage: CTAs, active states, highlights  

Glitch Purple  
#9D00FF  
Usage: glitch shadows, depth accents

---

# 4. EXTENDED PALETTE

Deep Black  
#020202

Soft Black  
#0A0A0A

Panel Black  
#0F0F0F

Tech Grey  
#1A1A1A

Divider Grey  
#111111

Primary Text  
#E6FDEB

Secondary Text  
#8A8F98

Muted Text  
#5C6068

Danger Red (rare)
#FF004C

---

# 5. COLOR DISTRIBUTION

85% black  
7% grey  
4% green  
3% purple  
1% accent

Green must feel like light, not paint.

Purple only for glitch accents.

---

# 6. GREEN BEHAVIOR

Toxic green must feel alive.

Apply:

Subtle glow  
Noise texture  
Soft pulse animation  
Hover illumination  
Energy flicker (rare)

Never use flat green.

---

# 7. GLITCH EFFECT RULES

Glitch must be subtle and controlled.

Allowed:

hover states  
logo reveal  
page transitions  
active navigation  
button hover

Glitch style:

1px purple offset  
1px green offset  
short horizontal shift  
80ms jitter max

Never:

continuous glitch  
large distortions  
text unreadable

---

# 8. TYPOGRAPHY

Headings:
Aggressive geometric sans-serif

Recommended:

Orbitron  
Rajdhani  
Exo 2

Technical UI:

JetBrains Mono  
IBM Plex Mono  
Fira Code

Usage:

Headings → sans serif  
UI labels → monospace  
body text → clean sans

---

# 9. UI STYLE

Permanent dark mode  
No light theme  
Minimal cards  
Large spacing  
Editorial layout  
Sharp UI  
Quiet interactions

The UI must feel:

silent  
surgical  
elite  
technical  
controlled

---

# 10. INTERACTIONS

Buttons:

micro glitch shift  
green glow increase  
purple offset flash

Links:

scanline underline

Navigation:

quiet hover  
no bounce  
no bright effects

---

# 11. LOADER EXPERIENCE

Terminal style loader

Example:

BYPASSING_EGO_PROTOCOL...  
ACCESSING_CORE...  
LOADING_TEAM_NODE...  
AUTHENTICATING...  
WELCOME TO TABOO

Monospace green animated text

---

# 12. LAYOUT PHILOSOPHY

Hero:

large logo  
centered  
minimal text  
dark background  
glitch reveal

Sections:

large blocks  
wide spacing  
horizontal rhythm

Avoid:

card grids  
small components  
busy layout

---

# 13. TECH STACK (DO NOT CHANGE)

Vite + React  
React Router  
Zustand  
TanStack Query  
Supabase  
Tailwind  
Framer Motion  
Cloudinary  
FullCalendar  
React Hook Form + Zod

---

# 14. APP STRUCTURE

Public:

Home  
Roster  
Talents  
Partners  
Blog  
Tryouts  
About

Private:

Calendar  
Events  
Bookings  
Profile  
Stats  
Admin

---

# 15. REFACTOR STRATEGY

Gemini must:

1. Analyze project
2. Detect UI problems
3. Detect layout problems
4. Detect color misuse
5. Detect spacing issues
6. Detect generic components

Then:

Create design tokens  
Refactor layout shell  
Refactor typography  
Refactor colors  
Refactor components  
Refactor pages

---

# 16. DESIGN TOKENS TO CREATE

Gemini must create:

color tokens  
spacing scale  
typography scale  
shadow system  
glow system  
glitch animation tokens

---

# 17. IMPORTANT RULES

Do not change stack  
Do not rewrite everything blindly  
Do not break routing  
Do not over engineer  
Refactor incrementally  
Keep architecture clean

---

# 18. GOAL

The final result must feel like:

A silent elite esports terminal  
Cyber noir interface  
Glitch controlled UI  
Premium dark experience

This document is the UI source of truth.

