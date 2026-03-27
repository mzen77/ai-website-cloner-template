# About Slide Section Spec

## Section
- Selector: `.section.slide`
- Padding: 112px 0
- Background: transparent (page bg)
- Overflow: clip

## Container
- Max-width: 1310px, padding 0 15px

## Title Box
- Max-width: 824px
- Display: flex, flex-direction: column, align-items: center, justify-content: center
- Centered horizontally (margin: 0 228px)
- Gap: 16px
- Margin-bottom: 64px

### Section Label
- Dot: 6x6px, border-radius 999px, bg black
- Text: "Geist Mono" 20px, line-height 26px, color black
- Label: "About us"
- Display: flex, gap: 12px, align-items: center

### Title
- H2: "Instrument Serif" 56px, line-height 61.6px, letter-spacing -0.544px, color black
- Max-width: 588px
- Text-align: center
- Text: "Building Customized Solutions Your Business"
- Margin-bottom: 8px

### Description
- Font: "Geist Mono" 16px, line-height 22.4px, color rgb(89,89,89), uppercase, letter-spacing -0.544px
- Text-align: center

## Slider
- Webflow native slider
- Card width: 634px, height: 394px
- Gap between slides: 32px (margin-right on each slide)
- Margin-bottom: 64px

### Slide Card (`.slider-inner-box`)
- Display: flex, flex-direction: row
- Background: white
- Border-radius: 10px

#### Text Side (`.slider-text-box`)
- Width: 354px
- Padding: 32px
- Display: flex, flex-direction: column, gap: 20px
- Justify-content: space-between
- Title: "Instrument Serif" 40px, line-height 52px, letter-spacing -1px
- Description: "Geist Mono" 16px, uppercase, color rgb(89,89,89), letter-spacing -0.544px

#### Image Side (`.slider-image-box`)
- Width: 280px
- Height: 394px
- Border-radius: 0 10px 10px 0

### Slide Content
- Slide 1: "Our Mission" / "To create websites that don't just look good..."
- Slide 2: "Our Values" / "To shape a digital world where design meets purpose..."
- Slide 3: "Our Mission" + counter stats

### Navigation Arrows
- Left arrow: 38x38px circle, bg white, border-radius 999px
- Right arrow: 38x38px circle, bg accent (#c9685f), border-radius 24px
- Arrow icon: 15x12px

### Slide Nav (dots)
- Numbered dots (1, 2, 3)
- Active: bg white
- Inactive: bg rgba(255,255,255,0.4)
- Positioned absolute bottom
