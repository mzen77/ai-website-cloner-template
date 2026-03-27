# Services Grid Section Spec

## Source selector: `.section.blog`

## Section
- Background: `transparent` (inherits page bg `#e6e8dd`)
- Padding: `120px 0`

## Container
- Max-width: `1310px`
- Padding: `0 15px`

## Header (`.title-box.service`)
- Max-width: `658px`
- Display: `flex`
- Flex-direction: `column`
- Align-items: `center`
- Gap: `16px`
- Margin-bottom: `64px`
- Centered within container (margin: `0 auto 64px`)

### Section Label (`.section-name-box`)
- Display: `flex`
- Flex-direction: `row`
- Align-items: `center`
- Gap: `12px`

#### Dot (`.dot`)
- Width: `6px`
- Height: `6px`
- Background: `rgb(0, 0, 0)`
- Border-radius: `999px`

#### Label Text (`.description-normal`)
- Font-family: `"Geist Mono", sans-serif`
- Font-size: `20px`
- Font-weight: `400`
- Line-height: `26px`
- Color: `rgb(0, 0, 0)`
- Text: "Our Services"

### Title (`h2`)
- Font-size: `72px`
- Font-weight: `400`
- Font-family: `"Instrument Serif", sans-serif`
- Line-height: `79.2px` (1.1)
- Letter-spacing: `-0.544px`
- Color: `rgb(0, 0, 0)`
- Text-align: `center`
- Text: "Empowering You With Reliable Service Excellence"

### Description (`p`)
- Font-size: `16px`
- Font-family: `"Geist Mono", sans-serif`
- Line-height: `22.4px`
- Letter-spacing: `-0.544px`
- Color: `rgb(89, 89, 89)`
- Text-transform: `uppercase`
- Text: "We provide a suite of tailored digital services designed to help businesses grow, innovate, and operate with confidence."

## Grid (`.w-dyn-items`)
- Display: `grid`
- Grid-template-columns: `1fr 1fr 1fr` (3 columns!)
- Gap: `16px`

## Card (`.service-inner-card`)
- Padding: `24px`
- Background: `rgb(255, 255, 255)` (white)
- Border-radius: `10px`
- Structure: icon -> title -> description -> arrow

### Card Icon (`.service-logo-box`)
- Width: `48px`
- Height: `48px`
- Min-height: `48px`
- Display: `flex`, justify/align center
- Position: `relative`
- Contains two images: default icon + hover icon (absolute positioned)

### Card Title (`.service-inner-card-title a.small-title`)
- Font-size: `40px`
- Font-family: `"Instrument Serif", sans-serif`
- Font-weight: `400`
- Line-height: `52px`
- Letter-spacing: `-1px`
- Color: `rgb(0, 0, 0)`
- Margin: `16px 0 24px` (on parent div)

### Card Description (`.service-card-description`)
- Font-size: `16px`
- Font-family: `"Geist Mono", sans-serif`
- Font-weight: `400`
- Line-height: `22.4px`
- Color: `rgb(89, 89, 89)`
- Text-transform: `none` (NOT uppercase, unlike other descriptions)

### Card Arrow (`.service-icon-box.inner-card`)
- Width: `38px`
- Height: `38px`
- Min-height: `38px`
- Background: `rgb(193, 192, 183)` (#c1c0b7)
- Border-radius: `999px`
- Overflow: `hidden`
- Margin-top: `24px`
- Contains arrow icon: `/images/services-page-arrow.svg` (15x13)

### Card Background (`.service-card-bg`)
- Background: `rgb(201, 104, 95)` (#c9685f, accent)
- Border-radius: `10px`
- Position: `absolute` (behind the card, revealed on hover)

## Hover behavior
- On hover: card bg goes dark, text becomes white
- Icon swaps from default to hover variant
- Arrow circle color changes
- Background element (`.service-card-bg`) animates

## Card Data (6 cards):
1. Advisory & Planning - icon-1
2. Program Development - icon-2
3. Support & Maintenance - icon-3
4. Research & Analysis - icon-4
5. Visual Identity - icon-5 (icon-4 used as default on site, but we use services-page-icon-5.svg)
6. Consultation & Strategy - icon-6
