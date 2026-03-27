# Blog Listing Page Spec

## URL: /blog

## Layout
- Section padding: 200px top, 112px bottom
- Container: max-width 1310px, padding 0 15px
- Background: transparent (inherits beige #e6e8dd from body)

## Title Box
- Flex row, justify-content: space-between, align-items: flex-end, gap: 24px
- Margin bottom: 64px
- Left box: max-width 570px, flex column, gap 16px
  - Section label: "Our Blog" with accent dot
  - Title: "Perspectives on Design, Tech & Innovation"
    - Font: Instrument Serif, 72px, line-height 79.2px, letter-spacing -0.544px

## Blog Grid Pattern (alternating rows)
- Row 1 (`.collection-list-wrapp.inner`): flex row, gap 32px
  - Large card (left): width ~696px, full height ~706px
  - Small card (right): width ~552px, max-width 552px
- Row 2 (`.collection-list-wrapp.blog._3`): centered, max-width 530px, gap 64px
  - Single centered card
- Row 3: Same as Row 1 but reversed (small left, large right)
- Row 4: Same as Row 2 (centered single)
- Row 5: Same as Row 1 (large left, small right)

## Blog Card Structure
- `.blog-single-card`: flex column, gap 16px
- Image: rounded 10px, overflow hidden
- Info row (`.date-text-box`): flex row, gap 16px
  - Category: `{ Category Name }` - font: Inter Display, 16px, uppercase, letter-spacing -0.544px
  - Date: font Inter Display, 18px, color #595959
- Title: font Instrument Serif, 40px, line-height 52px, letter-spacing -1px, black

## Footer
- Uses standard footer section
