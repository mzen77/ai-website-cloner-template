# Success Stories Section Spec

## Source selector: `.section.values`

## Section
- Background: `rgb(255, 255, 255)` (white)
- Padding: `120px 0`

## Container
- Max-width: `1310px`
- Padding: `0 15px`

## Header (`.title-box.success`)
- Display: `flex`
- Flex-direction: `row`
- Justify-content: `space-between`
- Align-items: `flex-end`
- Gap: `24px`
- Margin-bottom: `64px`

### Left Box (`.title-left-box.success`)
- Display: `flex`
- Flex-direction: `column`
- Gap: `16px`
- Align-items: `flex-start`
- Max-width: `488px`

#### Section Label (`.section-name-box`)
- Display: `flex`
- Align-items: `center`
- Gap: `12px`
- Dot: 6x6, black, rounded
- Text: "Success Stories" (Geist Mono, 20px)

#### Title (`h2`)
- Font-size: `48px`
- Font-family: `"Instrument Serif", sans-serif`
- Line-height: `52.8px` (1.1)
- Letter-spacing: `-0.544px`
- Color: `rgb(0, 0, 0)`
- Text-align: `start` (left-aligned)
- Text: "Success Stories That Define Our Cloud Impact"

### Right Box (`.title-right-box.success`)
- Max-width: `480px`

#### Description (`p`)
- Font-size: `16px`
- Font-family: `"Geist Mono", sans-serif`
- Line-height: `22.4px`
- Letter-spacing: `-0.544px`
- Color: `rgb(89, 89, 89)`
- Text-transform: `uppercase`
- Text: "We specialize in building customized digital solutions that align with your business goals."

## Cards Grid (`.success-image-wrapp`)
- Display: `grid`
- Grid-template-columns: `1fr 1fr`
- Gap: `32px` (from CSS custom property `--spacing-normal`)

## Card (`.success-image-box`)
- Border-radius: `10px`
- Overflow: `hidden`
- Position: `relative`

### Card Image (`.success-image`)
- Full width, covers the entire card
- Object-fit: `cover`

### Text Overlay (`.success-text-box-wrapp`)
- Position: `absolute`
- Inset: `0` (top/left/right/bottom: 0)
- Display: `flex`
- Flex-direction: `column`
- Justify-content: `space-between`
- Align-items: `flex-start`
- Padding: `32px`

### Counter (`.about-counter-single`)
- Display: `flex`
- Flex-direction: `column`
- Gap: `8px`

#### Counter Number
- Font-family: `"Instrument Serif", sans-serif`
- Font-size: `60px`
- Line-height: `60px`
- Uses scroll-based digit animation (odometer style)
- Color: white (over dark image)

#### Counter Label (`.counter-description`)
- Font-family: `"Instrument Serif", sans-serif` (NOT Geist Mono - different from other labels)
- Font-size: `16px`
- Line-height: `20.8px`
- Color: white (over dark image)
- Text-transform: `uppercase` (visually, from Geist Mono appearance)

### Success Text Box (`.success-text-box`)
- Display: `flex`
- Justify-content: `space-between`
- Align-items: `center`
- Gap: `20px`

### Arrow Button (`.success-arrow-box`)
- Width: `40px`
- Height: `40px`
- Background: `rgb(201, 104, 95)` (#c9685f)
- Border-radius: `999px`
- Overflow: `hidden`

### Success Icon (`.success-icon`)
- Card 1: `/images/success-icon-2.svg` (top-right area)
- Card 2: `/images/success-icon-1.svg` (top-left area, class `_2`)

## Card Data:
1. Image: success-image-1.webp, Stat: 78%, Label: "Longer average Session Duration", Icon: success-icon-2.svg
2. Image: success-image-2.webp, Stat: 78x (or similar), Label: "Increase in demo Requests", Icon: success-icon-1.svg

## Layout Notes:
- Card 1: icon at bottom-right, counter+label at bottom-left, arrow button at bottom-right
- Card 2: icon at top-left, counter+label at bottom-left, arrow button at bottom-right
- Text overlay structure differs slightly between cards (icon position)
