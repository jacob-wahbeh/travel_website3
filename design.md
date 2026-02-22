# [Company Placeholder Name] — Website Design Document (Option 6: Heritage & Classic)

> A highly traditional, established, and grounded design. This avoids *all* modern web tropes (no full-bleed images, no dark mode luxury, no floating shadows, no rounded UI). It feels like reading a beautifully bound history book or an informational brochure from a 100-year-old institution.

---

## Design Philosophy: "Heritage & Classic"

The user noted that Option 5 still felt too modern and too similar to Option 1 (which was dark luxury). 

**Option 6** is a hard pivot away from modern web design trends. It is intended to look like a highly established, serious, and deeply knowledgeable small business. It prioritizes structure, dense but readable information, and high-contrast classic typography. 

This is not a "lifestyle" brand; it is an *institution* of travel. 

---

## 1. Brand Identity

### 1.1 Brand Positioning
- **Market:** In-depth, historically focused tours of Jordan for mature travelers who value deep knowledge over flashy experiences.
- **Tone:** Academic, established, deeply respectable, and highly trustworthy.
- **Tagline ideas:**
  - *"Guiding the Curious Since 1985."*
  - *"The Standard in Jordanian Antiquities & Travel."*

### 1.2 Color Palette

A completely traditional palette. No trendy colors. No dark-mode luxury.

| Role | Color | Hex | Usage |
|---|---|---|---|
| **Primary Base** | Crisp White | `#FFFFFF` | The absolute main background. Clean, high contrast. |
| **Primary Text** | True Black | `#000000` | Maximum contrast for ultimate readability. |
| **Brand Accent** | Heritage Crimson | `#8B0000` | Used for primary buttons, important headings, and classic rules. |
| **Secondary Accent** | Slate Gray | `#4A4A4A` | Secondary text, borders, and subtle shading. |
| **Muted Background** | Pale Stone | `#F5F5F0` | Used strictly to box off specific content areas (no full-bleed sections). |

### 1.3 Typography

Fonts that belong in a library or a classic newspaper. 

| Role | Font | Size (Desktop) | Notes |
|---|---|---|---|
| **Headings (H1-H3)** | **Georgia** | 32px–48px | The most classic web serif available. Highly legible, instantly recognizable as "traditional". |
| **Body Text** | **Arial / Helvetica** | 16px–18px | Clean, standard, no-nonsense sans-serif for body copy. No trendy geometry. |

---

## 2. Design Principles

1. **The "Boxed" Layout:** Absolutely zero full-bleed background images or edge-to-edge color blocks. The entire website is contained within a strict, visible center column (e.g., `max-width: 1000px`), with clear margins on the sides.
2. **Sharp Edges:** Zero `border-radius`. Every image, button, and container is a perfect rectangle.
3. **High Contrast & Borders:** Instead of floating drop-shadows, elements are separated by solid, 1px borders (e.g., `1px solid #CCCCCC`).
4. **Information Density:** Content is grouped logically with clear subheadings, bullet points, and rules (`<hr>`).

---

## 3. Page Structure & Layouts

### 3.1 Global Components

#### Navbar (Strict & Functional)
- **Layout:** A thick white bar. Logo strictly on the left (in Georgia font). Links strictly on the right. 
- **Underline:** A solid 2px Heritage Crimson border separates the navbar from the content below. 

#### Footer (Informational)
- **Layout:** Pale Stone background. Strict 4-column grid. Lists of links, full contact address, and plain text copyright. No massive logos or sweeping graphics.

---

### 3.2 Home Page

#### Section 1: The "Hero" (Classic Banner)
- **Layout:** *Not* full screen. A boxed image banner at the top of the content column, bordered by a thin grey line. 
- **Text:** Sitting strictly *below* the image (not overlaid on top of it). 
  - H1: "The Standard in Jordanian Antiquities & Travel." (Georgia, Crimson).
  - Paragraph: Arial text explaining the company's legacy.

#### Section 2: Established Expertise
- A strict 2-column layout. 
  - Left: A historical photo of the company/founders.
  - Right: Dense, highly informative text about their decades of routing expertise.

#### Section 3: Featured Offerings
- A strict 3-column grid of plain rectangular cards. Each card has a sharp top image, a Georgia title, an Arial description, and a sharp, rectangular Crimson button that says "Read More."

---

### 3.3 Itineraries Page (Tours)
- **Layout:** A traditional list view (not a masonry or card grid). 
- **Row Design:** Each tour is a horizontal row. Image on the left (sharp rectangle), detailed information and tabular data (duration, exact dates, precise cost) on the right. 

### 3.4 Archive Page (Gallery)
- **Layout:** A rigid, perfect square grid. 
- **Vibe:** It should look like an archeological archive or a historical society photo gallery. Images click to open in a stark, simple viewer.

### 3.5 History Page (About)
- **Focus:** The timeline of the institution.
- **Content:** Looks like an article. Heavy use of Georgia headings, drop caps, and blockquotes with solid left-borders.

### 3.6 Contact Directory (Contact)
- **Layout:** Split layout. 
- **Left:** Precise office locations, mailing addresses, and specific department phone numbers.
- **Right:** A highly traditional form with sharp square inputs and a solid crimson Submit button.

---

## 4. Interaction Design
- **Hover States:** Extremely utilitarian. Links get an underline. Buttons might invert color (Crimson background/White text to White background/Crimson text & border). 
- **Animations:** None. The site should feel instantaneous and static, like a printed document.

## 5. Technical Architecture
- **Framework:** React + Vite.
- **Styling:** Vanilla CSS. Strict use of classic system fonts and rigid box-models.
