# Project/Portfolio Listing Page Spec

## URL: /project

## Layout
- Section padding: 200px top, 112px bottom
- Container: max-width 1310px, padding 0 15px
- Background: transparent (inherits beige body)
- NO dark hero - the page uses the same beige as body

## Title Box
- Flex row, justify-content space-between, align-items flex-end, gap 24px
- Margin bottom: 64px
- Left box: max-width 570px, flex column, gap 16px
  - Section label: "Portfolio" with accent dot
  - Title: "Showcasing Our Most Innovative Work"
    - Font: Instrument Serif, 72px, line-height 79.2px, letter-spacing -0.544px

## Project Grid
- CSS Grid: 2 columns of 624px each, gap 32px
- Each project item: width 624px, height ~606px
- Project card structure:
  - Image with hover scale effect, rounded 10px
  - Category text: Geist Mono, 16px, uppercase, color #595959
  - Title: Instrument Serif, 40px, line-height 52px, letter-spacing -1px

## Footer
- Standard footer section (NOT CTA - the project page goes directly to footer)
- Actually has: CTA section + Footer
