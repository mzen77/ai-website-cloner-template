# Testimonial Section Spec

## Section
- Selector: `.section.testimonial`
- Padding: 112px 0
- Background: black

## Title Area
- Label: "Testimonial" with dot
- Title: "Instrument Serif" 56px, line-height 61.6px, letter-spacing -0.544px, color white
- Text: "What Our Clients Are Saying"
- Description: "Geist Mono" 16px, uppercase, color rgb(193,192,183), letter-spacing -0.544px

## Tabs Layout
- Display: flex, gap: 64px, justify-content: space-between
- Flex-direction: row

### Tab Menu (left)
- Width: 300px
- Display: flex, flex-direction: column, gap: 35px

#### Tab Link
- Each tab link contains:
  - Author wrapper: display flex, gap 34px, align-items center
    - Author image: 56x56px, square (no border-radius)
    - Author name: "Instrument Serif" 24px, line-height 31.2px, color white
    - Author role: "Geist Mono" 16px, uppercase, color rgb(193,192,183)
  - Number: "Geist Mono" 24px, color white (01, 02, 03)

### Tab Content (right)
- `.testimonial-text-box`: display flex, flex-direction column, gap 150px, width 788px

#### Quote
- Font: "Instrument Serif" 32px, line-height 44.8px, color white, letter-spacing -0.544px
- Uses curly quotes

#### Author (in content)
- Display: flex, gap 24px, align-items center
- Image: 56x56px square
- Name: "Instrument Serif" 24px, color white
- Role: "Geist Mono" 16px, uppercase, color rgb(193,192,183)

### Testimonial Data
1. Benjamin Harris / Ui/Ux Design / author-image-6.webp
   Quote: "Rendani completely transformed the way our business operates..."
2. Michael Thompson / Web development / author-image-4.webp
   Quote: "Working with this team was a seamless experience..."
3. David Anderson / Project manger / author-image-5.webp
   Quote: "From strategy to execution, everything was handled with professionalism..."
