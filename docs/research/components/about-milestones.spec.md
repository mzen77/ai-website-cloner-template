# Milestones Section Spec

## Section
- Selector: `.section.milestones`
- Padding: 112px 0
- Background: white (NOT black)

## Title Box
- Label: "Celebrating Milestones" with dot + "Geist Mono" 20px
- Title: "Instrument Serif" 56px, line-height 61.6px, letter-spacing -0.544px, color black
- Text: "Successes That Define Our Journey"

## Content Layout (`.upper-box.milestones`)
- Display: flex, gap: 20px

### Left Box (image)
- Width: 362px
- Image: milestones-image.webp
- Overflow: hidden

### Right Box (timeline)
- Width: 854px (flex: 1)
- Copyright text: "(c)2015-29" in "Geist Mono" 16px, color rgb(89,89,89), uppercase

### Milestone Cards
- Each card: display flex, padding 32px 0, gap 20px
- Flex-direction: row, justify-content: space-between, align-items: center
- Border-bottom: 1px solid rgba(0,0,0,0.6)

#### Card Inner Layout
- Wrapper: display flex, gap 112px, align-items center
  - Icon wrapper: contains milestone icon (100px wide, ~21px tall)
  - Description: "Instrument Serif" 16px, line-height 20.8px, color rgb(0,0,0)
- Year: "Geist Mono" 16px, uppercase, color rgb(89,89,89), letter-spacing -0.544px

### Milestone Data
1. 2026 - "Site of the day / No-Code honor" - milestones-icon-1.svg
2. 2025 - "Red dot design awards" - milestones-icon-2.svg
3. 2024 - "Site of the month / Honorable mention" - milestones-icon-3.svg
4. 2023 - "Site of the year / No-Code honor" - milestones-icon-4.svg
5. 2022 - "Site of the month" - milestones-icon-5.svg
