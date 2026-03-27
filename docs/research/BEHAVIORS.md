# Behaviors - Cloudify Homepage

## GSAP Animations

### SplitText + ScrollTrigger (About Section)
- **Element**: `.animation-text` (H1 in about section)
- **Text**: "We believe that every business deserves solutions as unique as its vision..."
- **Mechanism**: GSAP SplitText splits text into individual letters (`.gsap_split_letter`)
- **Initial state**: Each letter at `opacity: 0.4`
- **Final state**: Each letter at `opacity: 1.0`
- **Trigger**: ScrollTrigger on `.about-title-box`
- **Start**: `clamp(top 60%)`
- **End**: `clamp(bottom 50%)`
- **Scrub**: `0.8` (smooth scroll-linked animation)
- **Letters animate sequentially as user scrolls through the section**

### SplitText + ScrollTrigger (Status Section)
- **Element**: `.animation-text-small` (text in status section)
- **Text**: "Your Ides brought to life with clear strategy creative design and flawless execution rooted in transparency"
- **Same mechanism as above but different trigger**
- **Trigger**: ScrollTrigger on `.animation-text-small`
- **Start**: `top bottom`
- **End**: `bottom top`
- **Scrub**: `0.8`

## Webflow IX2 Animations

### Hero Entrance (on page load)
- **Elements**: `.primary-title.white`, `.hero-button`, `.hero-description-box`
- **Animation**: translate3d(0, 30px, 0) → translate3d(0, 0, 0), opacity 0 → 1
- **Timing**: Staggered, ~0.5s duration each

### Section Scroll-Into-View Animations
Many elements have `opacity: 0` initially and animate to `opacity: 1` when scrolled into view:
- `.section-name-box` (section labels like "About Us", "Core Values")
- `.secondary-title` (section headings)
- `.title-right-box` (description text beside headings)
- `.about-us-card` (cards in about section)
- `.service-title-box` (services heading)
- `.service-description-box` (services description)
- `.service-single-card` (individual service cards)

### Button Hover Animation
- **Elements**: `.primary-button` with nested `.primary-button-hover-title`
- **Mechanism**: Text slides up from below on hover
- **Hover title starts at**: `opacity: 0; transform: translate3d(0, 100%, 0)`
- **Hover title animates to**: `opacity: 1; transform: translate3d(0, 0, 0)`
- **Original text slides up and out simultaneously**

### About Card Arrow Link Hover
- **Element**: `.about-card-arrow-link`
- **Two arrow images stacked**: one static, one absolute positioned
- **On hover**: arrow slides/rotates

### Values Image Box
- **Element**: `.values-image-box`
- **Has IX2 animation** (entrance: opacity + translateY)

### Values Accordion
- **Interaction model**: CLICK-DRIVEN (W3 tabs)
- **Container**: Uses Webflow tabs (`.w-tab-link`, `.w-tab-content`)
- **Active tab**: dark background, shows description text
- **Inactive tabs**: transparent/border-only, collapsed
- **Image changes**: corresponding image shown per active tab
- **4 tabs**: "What services does Widora offer?", "Modern & Innovation-Driven", "Growth & Scalability Focus", "Trust & Reliability"

### Service Cards
- **Hover**: Icon swaps (default → hover variant), arrow icon appears
- **Each card has**: logo-box with 2 stacked icons (default + hover), service name, arrow
- **Border-bottom separator between cards**

### Pricing Toggle
- **Monthly/Yearly toggle buttons**
- **Interaction**: Click to switch pricing display
- **Monthly prices**: Free $0000, Popular $1500, Pro $3200
- **Yearly prices**: Free $0000, Popular $1260, Pro $2560

### Testimonials
- **Interaction model**: CLICK-DRIVEN accordion rows
- **4 testimonial entries as rows**
- **Default**: Shows role + name in a row with expand icon
- **Expanded**: Shows full card with image, quote text, date
- **First one expanded by default**

## Responsive Behavior (to be confirmed at tablet/mobile)
- Navbar gets hamburger menu at mobile
- Grid sections likely stack to single column
- Font sizes likely reduce
