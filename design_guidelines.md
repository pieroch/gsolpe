# Design Guidelines: Portal Corporativo de Soluciones de Software

## Design Approach
**Reference-Based**: Drawing inspiration from modern B2B SaaS leaders (Linear, Stripe, Notion) with enterprise credibility. Professional, trust-building aesthetic that showcases technical expertise while remaining approachable.

## Core Design Philosophy
Clean, data-driven design that emphasizes your technical capabilities. Modern without being trendy, professional without being corporate-stiff. The design communicates innovation and reliability simultaneously.

---

## Color Palette

**Primary (Brand Identity)**
- Deep Navy: 220 45% 15% - Headers, primary text, strong CTAs
- Tech Blue: 210 85% 45% - Interactive elements, links, accents
- Soft Blue: 210 60% 96% - Light backgrounds, subtle sections

**Accents & Supporting**
- Success Green: 150 65% 45% - Success states, positive metrics
- Alert Orange: 25 85% 55% - Highlighting key features, important CTAs
- Neutral Grays: 220 10% 25% (dark text), 220 5% 60% (secondary text), 220 8% 95% (borders/dividers)

**Dark Mode** (if applicable)
- Background: 220 20% 10%
- Surface: 220 15% 15%
- Text: 220 5% 95%

---

## Typography

**Headings**: Inter (Google Fonts) - Modern, professional, excellent at all sizes
- H1: 3.5rem (56px) / font-bold / -0.02em tracking
- H2: 2.5rem (40px) / font-bold / -0.01em tracking  
- H3: 1.75rem (28px) / font-semibold
- H4: 1.25rem (20px) / font-semibold

**Body**: Inter
- Large: 1.125rem (18px) / font-normal / 1.7 line-height
- Base: 1rem (16px) / font-normal / 1.6 line-height
- Small: 0.875rem (14px) / font-normal / 1.5 line-height

**Code/Technical**: JetBrains Mono (for dashboard specs, technical details)

---

## Layout System

**Spacing Scale**: Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24, 32
- Component internal: p-6, p-8
- Section vertical: py-16, py-20, py-24
- Container max-widths: max-w-7xl (main content), max-w-6xl (text-heavy sections)

**Grid System**
- Desktop: 3-4 columns for features/services, 2 columns for case studies
- Tablet: 2 columns maximum
- Mobile: Single column stack

---

## Component Library

### Navigation
Top navigation bar with sticky behavior, logo left, menu items center-right, CTA button far right. Transparent on hero, solid white/dark on scroll with subtle shadow.

### Hero Section (Full-width, 75vh)
Split layout: Left side with bold headline + value proposition + dual CTAs (primary + secondary outline). Right side with dashboard preview image or product screenshot showing real interface. Background: Subtle gradient from Soft Blue to white.

### Service Cards
Grid of industry-specific solutions. Each card: Icon (top), industry name (bold heading), 2-3 sentence description, "Ver más" link. Hover: subtle lift (translate-y-1), border color change. Background: white with border, not heavy shadows.

### Product Showcase Section
Full-width alternating layout: Screenshot left/right alternating with feature descriptions. Include: Product name, key features as bullet points with checkmarks, technical specifications in code-style formatting.

### Dashboard Gallery
Masonry or grid layout showcasing dashboard screenshots. Each with: Thumbnail, dashboard name, industry tag, data source indicator ("OpenData Perú"). Click to expand/view details.

### Industry Solutions Cards
3-column grid: Mining, Retail, Logistics, etc. Each card includes: Industry icon, title, 3-4 key capabilities, relevant metrics/stats if available, CTA link.

### Trust Indicators
Subtle section with: "Empresas que confían en nosotros" + client logos in grayscale (colored on hover), or metrics: "X proyectos completados", "X industrias atendidas".

### Contact Form
2-column layout on desktop: Form (left) with fields for Nombre, Email, Empresa, Industria (dropdown), Mensaje. Right side: Contact information, office hours, response time expectation.

### Footer
Multi-column: Company info + quick links (Productos, Servicios, Industrias) + Contact details + Social links. Include newsletter signup: "Recibe actualizaciones sobre nuevas soluciones".

---

## Visual Elements

### Icons
Material Icons (via CDN) - consistent, professional, recognizable. Use outlined style for lighter feel.

### Images
**Required Images**:
1. **Hero**: Large dashboard preview (1200x800px min) showing colorful data visualization, professional UI
2. **Product Screenshots**: 3-4 high-quality screenshots of inventory software interface
3. **Dashboard Previews**: 6-8 dashboard thumbnails showcasing Peru open data visualizations
4. **Industry Icons/Graphics**: Simple, modern icons for mining, retail, logistics sectors

### Animations
Minimal and purposeful:
- Fade-in on scroll for sections (subtle, once)
- Hover states: slight scale/lift for cards
- NO complex scroll-driven animations
- Smooth page transitions only

---

## Page Structure (5-7 Sections)

1. **Hero**: Value proposition + visual proof
2. **Servicios por Industria**: 3-4 industry cards highlighting solutions
3. **Producto Destacado**: Inventory software showcase with screenshots
4. **Dashboards OpenData**: Gallery of dashboard examples
5. **Propuesta de Valor**: Why choose us - technical expertise, industry knowledge, support
6. **Contacto**: Form + information
7. **Footer**: Complete with newsletter, links, contact

---

## Design Principles

- **Hierarchy First**: Clear visual path from headline → features → CTAs
- **Data as Design**: Use real metrics, dashboard previews prominently
- **Professional Warmth**: Clean but not cold - use friendly microcopy in Spanish
- **Proof Over Promise**: Show actual products/dashboards, not generic stock imagery
- **Consistent Rhythm**: py-20 standard section spacing, maintain throughout

This creates a modern, professional B2B software portal that builds trust through demonstrated technical capability while remaining visually engaging and accessible.