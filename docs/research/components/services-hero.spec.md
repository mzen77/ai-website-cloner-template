# Services Hero Section Spec

## Source selector: `.section.service`

## Section
- Background: `rgb(255, 255, 255)` (white)
- Padding: `200px 0 112px`

## Container
- Max-width: `1310px`
- Padding: `0 15px`
- Margin: `0 auto` (centered via margin)

## Title Box (`.title-box.services`)
- Max-width: `734px`
- Display: `flex`
- Flex-direction: `column`
- Align-items: `center`
- Justify-content: `center`
- Gap: `16px`
- Margin-bottom: `64px`
- Centered within container (margin: `0 auto 64px`)

## Title (`h2.secondary-title.align`)
- Font-size: `72px`
- Font-weight: `400`
- Font-family: `"Instrument Serif", sans-serif`
- Line-height: `79.2px` (1.1)
- Letter-spacing: `-0.544px`
- Color: `rgb(0, 0, 0)`
- Text-align: `center`
- Text: "Building Solutions for Modern Businesses"

## Description (`p.small-description-regular`)
- Font-size: `16px`
- Font-family: `"Geist Mono", sans-serif`
- Line-height: `22.4px` (1.4)
- Letter-spacing: `-0.544px`
- Color: `rgb(89, 89, 89)`
- Text-transform: `uppercase`
- Text-align: `center`
- Text: "We specialize in crafting customized digital solutions that align perfectly with your business goals. By combining strategy creativity and technology"

## Button (`.secondary-button`)
- Margin-top: `16px` (via `.button-box.service`)
- Padding: `8px 8px 8px 24px`
- Border: `0.5px solid rgba(0, 0, 0, 0.3)`
- Border-radius: `80px`
- Display: `inline-block`
- Inner structure:
  - `.primary-button-content`: flex, align-items center, gap 10px
  - `.primary-button-text-wrap`: flex, align-items center, overflow hidden, h24px
  - `.primary-button-title`: font-family "Geist Mono", font-size 16px, text-transform uppercase, line-height 24px
  - `.primary-button-icon-wrap.secondary`: w40px, h32px, border-radius 20px
  - `.button-did`: w10px, h10px, bg `rgb(201, 104, 95)`, border-radius 999px
  - Button image: `/images/button-image.svg` (40x32)
- Text: "Book a call"
- Hover: text slides up with duplicate text sliding in from below

## Hero Images (`.service-hero-image-box`)
- Display: `flex`
- Gap: `32px`
- Align-items: `flex-end`

### Image 1 (`.service-single-image-box._1`)
- Width: `624px` (equal with image 2)
- Height: `748.797px`
- Border-radius: `10px`
- Overflow: `hidden`
- **Margin-bottom: `120px`** (offset higher than image 2)
- Image: `/images/services-hero-image-1.webp`

### Image 2 (`.service-single-image-box`)
- Width: `624px`
- Height: `748.797px`
- Border-radius: `10px`
- Overflow: `hidden`
- No margin-bottom (sits lower)
- Image: `/images/services-hero-image-2.webp`
