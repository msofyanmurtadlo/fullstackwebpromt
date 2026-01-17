export class Step3UIComponents {
  constructor() {
    this.id = "step3";
    this.name = "UI Components & Design System";
    this.description =
      "Membuat komponen UI yang reusable dan design system yang konsisten";
  }

  generatePrompt(config, previousResults) {
    return `**INSTRUKSI STEP 3: UI COMPONENTS & DESIGN SYSTEM**

Untuk frontend aplikasi "${config.projectName}" dengan ${config.frontend}:

1. **Buat Design System**:
   - **Color Palette**: 
     - Primary: ${config.primaryColor}
     - Secondary, Accent, Success, Warning, Error, Neutral
     - Gunakan HSL untuk variasi (light, dark variants)
   - **Typography Scale**:
     - Font families (Google Fonts: Inter, Roboto, atau Outfit)
     - Font sizes (h1-h6, body, small, etc.)
     - Font weights dan line heights
   - **Spacing System**: 
     - Consistent spacing scale (4px, 8px, 16px, 24px, 32px, etc.)
   - **Border Radius**: 
     - sm, md, lg, xl, full
   - **Shadows**: 
     - Elevation levels untuk depth
   - **Animations**:
     - Transition durations dan easing functions
     - Micro-animations untuk interactions

2. **Buat Reusable Components**:
   
   **A. Form Components:**
   - **Button**: 
     - Variants: primary, secondary, outline, ghost, danger
     - Sizes: sm, md, lg
     - States: default, hover, active, disabled, loading
   - **Input**: 
     - Types: text, email, password, number, textarea
     - With label, error message, helper text
     - Icon support (prefix/suffix)
   - **Select/Dropdown**:
     - Single & multi-select
     - Searchable option
   - **Checkbox & Radio**:
     - Custom styling
     - Group variants
   - **DatePicker & TimePicker**
   
   **B. Layout Components:**
   - **Card**: 
     - With header, body, footer
     - Variants: elevated, outlined, filled
   - **Modal/Dialog**:
     - Backdrop, close button
     - Sizes: sm, md, lg, fullscreen
   - **Drawer/Sidebar**:
     - Collapsible
     - Responsive
   - **Navbar**:
     - Desktop & mobile responsive
     - With logo, menu, user profile
   
   **C. Data Display:**
   - **Table**:
     - Sortable columns
     - Pagination
     - Row selection
     - Responsive (mobile card view)
   - **Badge/Tag**:
     - Status indicators
     - Color variants
   - **Avatar**:
     - With fallback initials
     - Sizes
   - **Toast/Notification**:
     - Success, error, warning, info
     - Auto-dismiss
   
   **D. Feedback Components:**
   - **Loading Spinner**
   - **Progress Bar**
   - **Skeleton Loader**
   - **Empty State**

3. **Implementasikan Layout Utama**:
   - **Navbar**: Logo, navigation menu, user dropdown
   - **Sidebar**: Collapsible, with icons, active state
   - **Footer**: Links, copyright, social media
   - **Page Container**: Consistent padding dan max-width
   - **Responsive Breakpoints**: mobile, tablet, desktop

4. **UI Style: ${config.uiStyle}**:
   ${this.getStyleGuidelines(config.uiStyle)}

5. **Best Practices**:
   - Semua komponen harus konsisten dengan design system
   - Gunakan CSS Variables untuk theming
   - Implementasikan dark mode support
   - Accessibility (ARIA labels, keyboard navigation)
   - Smooth transitions dan micro-animations
   - Mobile-first responsive design

**OUTPUT YANG DIHARAPKAN:**
- File CSS/SCSS dengan design tokens
- Komponen-komponen yang reusable dan well-documented
- Storybook atau component showcase (optional)
- Konsistensi visual di semua komponen

Berikan kode yang clean, modular, dan mudah di-maintain.`;
  }

  getStyleGuidelines(uiStyle) {
    const guidelines = {
      "Modern Glassmorphism": `
   - Background: blur effect dengan transparency
   - Border: subtle 1px dengan opacity rendah
   - Shadow: soft, multi-layered
   - Colors: vibrant dengan transparency
   - Animations: smooth fade dan slide`,

      "Minimalist Clean": `
   - Background: white/light gray
   - Border: thin, subtle
   - Shadow: minimal, hanya untuk elevation
   - Colors: monochrome dengan 1-2 accent colors
   - Animations: subtle, fast`,

      "Dark Mode Premium": `
   - Background: dark grays (#0f0f0f, #1a1a1a)
   - Border: subtle dengan glow effect
   - Shadow: deep shadows dengan colored glow
   - Colors: vibrant accents pada dark background
   - Animations: smooth dengan glow effects`,

      "Colorful Vibrant": `
   - Background: gradients dan vibrant colors
   - Border: bold, colorful
   - Shadow: colorful, vibrant
   - Colors: multiple vibrant colors, high contrast
   - Animations: playful, bouncy`,
    };

    return guidelines[uiStyle] || guidelines["Modern Glassmorphism"];
  }
}
