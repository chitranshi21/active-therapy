# Active Love - Design Specification

## Visual Design Overview

This document describes the visual design system for the Active Love app prototype.

## 🎨 Color System

### Primary Palette
```css
/* Pinks & Roses - Love, Warmth, Compassion */
--soft-pink: #FFB6C1
--warm-coral: #FF7F7F
--rose-gold: #E8B4B8

/* Purples - Wisdom, Depth, Dignity */
--deep-purple: #4A3B5C

/* Accent */
--golden: #FFD700

/* Backgrounds */
--pink-50: #fdf2f8
--rose-50: #fff1f2
--purple-50: #faf5ff
```

### Gradients
- **Primary Background**: `linear-gradient(to bottom right, pink-50, rose-50, purple-50)`
- **Heart Button**: `linear-gradient(to bottom right, #ec4899, #e11d48)`
- **CTA Buttons**: `linear-gradient(to right, #ec4899, #f43f5e)`
- **Title Text**: `linear-gradient(to right, #db2777, #9333ea)` (with text-clip)

### Semantic Colors
- **Success/Positive**: Green tones (for mood improvement)
- **Neutral**: Gray tones (for neutral states)
- **Gentle Warnings**: Soft orange (non-alarming)

## 🔤 Typography

### Font Stack
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont,
             'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu',
             'Cantarell', sans-serif;
```

### Type Scale
- **Hero Title**: 3rem (48px) - Bold
- **Section Title**: 2.5rem (40px) - Bold
- **Subsection**: 2rem (32px) - Bold
- **Body Large**: 1.25rem (20px) - Regular
- **Body**: 1rem (16px) - Regular
- **Small**: 0.875rem (14px) - Regular

### Text Treatments
- Gradient text for main titles
- Subtle drop shadow for better legibility on gradients
- Line height: 1.5 for body text, 1.2 for headings

## 🎭 Components

### Welcome Screen
**Layout**: Centered, max-width 2xl (672px)

**Key Elements**:
- Animated heart icon (32x32 grid, with pulsing glow)
- Hero title with gradient text
- Description card with backdrop blur (white/50%)
- Large CTA button (rose gradient, rounded-full)
- Subtle attribution text at bottom

**Animations**:
- Staggered fade-in of elements (0.2s intervals)
- Continuous pulsing glow on heart icon
- Button hover: scale(1.05)
- Button tap: scale(0.95)

### Mood Check
**Layout**: 2-column grid on mobile, 3-column on desktop

**Key Elements**:
- Large emoji (text-6xl, 60px)
- Mood label below emoji
- Card style: white bg, shadow-lg, rounded-2xl
- Selected state: 4px rose ring with offset

**Animations**:
- Staggered entrance (0.1s per mood)
- Hover: scale(1.05)
- Selection: Ring animation

### Active Love Tool (Main Experience)
**Layout**: Full viewport, centered content

**Background**: Animated gradient cycle (8s duration)

**Key Elements**:

1. **Instructions Text** (top)
   - Changes based on progress state
   - Fade transitions between states

2. **Person Silhouette** (top of heart area)
   - Emoji: 🧍
   - Dark cloud overlay when not holding
   - Cloud dissolves when love flows

3. **Ripple Effects**
   - Multiple concentric circles
   - Animate from scale(1) to scale(2.5)
   - Fade from opacity 1 to 0
   - Duration: 2s
   - New ripple every 600ms

4. **Heart Button** (center)
   - Size: 160x160px (40 rem units)
   - Gradient: pink-500 to rose-600
   - Shadow: Dynamic based on interaction
     - Default: 0 20px 40px rgba(0,0,0,0.2)
     - Holding: Multiple glowing shadows
   - Icon: Heart SVG (80px)

5. **Glow Effect**
   - Blurred circle behind heart
   - Pulsing animation when holding
   - Size: 192px (48 rem units)

6. **Progress Ring**
   - SVG circle, 180px radius
   - Stroke: 4px
   - Background: rose-200
   - Foreground: rose-500
   - Animates stroke-dashoffset based on progress

7. **Progress Counter**
   - Large percentage (4xl)
   - Appears when progress > 0
   - Fade in/out

**Interaction States**:
- Intro: "Think of Someone"
- Instruction: "Send Love From Your Heart" (3s)
- Active: Interactive heart with ripples
- Complete: Celebration with sparkles ✨

### Reflection Screen
**Layout**: Centered, max-width 2xl

**Key Elements**:

1. **Before/After Comparison**
   - Horizontal layout with arrow
   - Large emojis (6xl)
   - Mood labels below
   - Staggered entrance animation

2. **Insight Card**
   - White/70% with backdrop blur
   - Rounded-2xl, shadow-lg
   - Dynamic content based on improvement
   - Icon, title, and description

3. **Force Explanation Card**
   - Purple-to-pink gradient background
   - Purple text for "Outflow" keyword
   - Rounded-2xl, shadow-lg

4. **Action Buttons**
   - Primary: Gradient button (Learn More)
   - Secondary: White button with border (Use Again)
   - Responsive: Stack on mobile, row on desktop

### Education Screen
**Layout**: Max-width 4xl, top padding

**Key Elements**:

1. **Header**
   - Gradient title text
   - Descriptive subtitle

2. **Accordion Sections**
   - White cards, rounded-2xl
   - Large icon + title in header
   - Expandable content area
   - Rotate arrow on expand (180deg)
   - Smooth height animation

3. **Resources Card**
   - Purple-pink gradient bg
   - Bulleted list with emoji icons

4. **CTA Button**
   - Large, centered "Practice Again"

5. **Disclaimer**
   - Small, centered, gray text

## 🎬 Animation Principles

### Timing
- **Quick interactions**: 0.3s (buttons, hovers)
- **UI transitions**: 0.5-0.8s (screen changes)
- **Ambient animations**: 2-3s (pulses, glows)
- **Background cycles**: 8s (gradient rotations)

### Easing
- **Ease-in-out**: Default for most transitions
- **Spring**: For interactive elements (whileHover, whileTap)
- **Ease-out**: For exit animations

### Motion Philosophy
- Organic, breathing quality
- Never mechanical or robotic
- Smooth and reassuring
- Purposeful - every animation has meaning

## 📐 Spacing System

Uses Tailwind's default spacing (4px base):
- **Micro**: 2-4 (8-16px) - Between related items
- **Small**: 6-8 (24-32px) - Between sections
- **Medium**: 12-16 (48-64px) - Between major sections
- **Large**: 20-24 (80-96px) - Major vertical spacing

## 🎯 Interactive States

### Buttons
- **Default**: Shadow, gradient
- **Hover**: scale(1.05), increased shadow
- **Tap**: scale(0.95)
- **Focus**: Outline ring (accessibility)
- **Loading**: Opacity 0.7, cursor wait

### Cards
- **Default**: White bg, shadow-lg
- **Hover**: Slight elevation increase
- **Selected**: Ring outline (4px rose)

## 📱 Responsive Breakpoints

```css
/* Mobile First */
sm: 640px   /* Small tablets */
md: 768px   /* Tablets */
lg: 1024px  /* Small laptops */
xl: 1280px  /* Laptops */
2xl: 1536px /* Desktops */
```

### Layout Adjustments
- **Mobile**: Single column, larger touch targets
- **Tablet**: 2-3 column grids where appropriate
- **Desktop**: Full layouts, more whitespace

## ♿ Accessibility

### Color Contrast
- All text meets WCAG AA standards (4.5:1 minimum)
- Important text on gradients has drop shadow for legibility

### Interactive Elements
- Minimum touch target: 44x44px
- Focus rings on all interactive elements
- Semantic HTML where possible

### Motion
- Respects `prefers-reduced-motion` (to be implemented)
- No epilepsy-triggering flashing

## 🌟 Special Effects

### Glass Morphism
```css
background: rgba(255, 255, 255, 0.5);
backdrop-filter: blur(10px);
```

### Glow Effect
```css
box-shadow: 0 0 20px rgba(255, 182, 193, 0.5);
```

### Gradient Overlay
- Used sparingly for emphasis
- Always with opacity control

## 🎨 Design Tokens (Future Implementation)

For production, these should be CSS variables:

```css
:root {
  /* Colors */
  --color-primary: #ec4899;
  --color-secondary: #9333ea;
  --color-accent: #FFD700;

  /* Spacing */
  --spacing-xs: 0.5rem;
  --spacing-sm: 1rem;
  --spacing-md: 1.5rem;
  --spacing-lg: 2rem;
  --spacing-xl: 3rem;

  /* Animations */
  --duration-quick: 300ms;
  --duration-normal: 500ms;
  --duration-slow: 800ms;

  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
  --shadow-md: 0 4px 6px rgba(0,0,0,0.1);
  --shadow-lg: 0 10px 20px rgba(0,0,0,0.15);
  --shadow-glow: 0 0 20px rgba(255,182,193,0.5);
}
```

## 🎭 Emotional Design Notes

The design aims to evoke:
- **Safety**: Soft colors, rounded corners, gentle animations
- **Warmth**: Pink/rose tones, glowing effects
- **Depth**: Purple accents, subtle gradients
- **Hope**: Light backgrounds, upward motion
- **Compassion**: Heart imagery, flowing movements
- **Trust**: Clear hierarchy, consistent patterns

Every design choice supports the therapeutic purpose of the tool.
