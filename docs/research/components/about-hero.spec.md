# About Hero Section Spec

## Section
- Selector: `.section.hero-about`
- Padding: 200px 0 64px
- Background: transparent (inherits page bg #eae4dc equivalent)

## Container
- Max-width: 1310px
- Padding: 0 15px
- Margin: 0 65px (auto-centered)

## Layout: Title Box (top row)
- Display: flex
- Flex-direction: row
- Justify-content: space-between
- Align-items: flex-start
- Gap: 24px
- Margin-bottom: 64px

### Left: Title
- Max-width: 526px
- H2 `.secondary-title`: font-size 72px, line-height 79.2px, letter-spacing -0.544px, font-family "Instrument Serif", font-weight 400, color rgb(0,0,0)
- Text: "Build Customized Solutions Business"

### Right: Title Right Box
- Max-width: 480px
- Display: flex, flex-direction: column, gap: 24px

#### Stars Row
- Display: flex, gap: 4px
- 5x star-icon.svg (21x22px each)

#### Quote Description
- Max-width: 450px
- Font: "Geist Mono" 16px, line-height 22.4px, color rgb(89,89,89), uppercase, letter-spacing -0.544px
- Text: Rendani completely transformed the way we operate...

#### Author Row
- Display: flex, gap: 24px, align-items: center
- Author image: 56x56px, no border-radius (square)
- Author name: "Instrument Serif" 24px, line-height 31.2px, color rgb(0,0,0)
- Author role: "Geist Mono" 16px, uppercase, color rgb(0,0,0), letter-spacing -0.544px

## Layout: Text Items Area
- Display: flex, flex-direction: column, gap: 32px

### Subtitle
- Font: "Instrument Serif" 32px, line-height 41.6px, color rgb(0,0,0)
- Text: "Rapid Response Times to Customers"

### Text Items Row
- Display: flex, gap: 64px
- Margin-bottom: 64px
- Two columns, each with 2 items stacked vertically (gap: 16px)

#### Text Item
- Icon: 24x24px SVG
- Text: "Geist Mono" 16px, uppercase, line-height 22.4px, color rgb(0,0,0), letter-spacing -0.544px

## Large Image
- Border-radius: 10px
- Overflow: hidden
- Height: 700px
- Margin-bottom: 48px

## Stats Counters
- Display: grid
- Grid: 4 columns (272px each)
- Gap: 64px
- Each counter has:
  - Top divider: 0.5px, color rgba(0,0,0,0.4)
  - Margin-top: 24px
  - Number: "Instrument Serif" 48px, line-height 48px, color rgb(0,0,0)
  - Label: "Geist Mono" 16px, uppercase, color rgb(0,0,0), letter-spacing -0.544px, line-height 22.4px
  - Values: 58k (Monthly visitors), 82% (Return rate), 16k (Monthly page views), 3,800 (Email subscribers)
