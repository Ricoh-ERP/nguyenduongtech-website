# OMNISYNC Custom Components (`src/components/omnisync/`)

This directory houses all shared React UI components custom-tailored for the OMNISYNC AI startup enterprise platform.

## Component Registry

### 1. `LayerArchitectureDiagram.tsx`

- **Purpose**: Displays the interactive 4-layer AI architecture framework stack (Data, Core AI, Workflow, Governance). Supports English and Vietnamese locales via translation mapping.
- **Usage**:

  ```tsx
  import LayerArchitectureDiagram from "@/src/components/omnisync/LayerArchitectureDiagram";

  // Render in layouts with current locale
  <LayerArchitectureDiagram locale={locale} />;
  ```

### 2. `SolutionCard.tsx`

- **Purpose**: Card component for cataloging and showcasing standard and custom AI modules. Maps target routing slugs correctly based on locale.
- **Usage**:

  ```tsx
  import SolutionCard from "@/src/components/omnisync/SolutionCard";

  <SolutionCard
    name="VisionGuard AI"
    track="ready-made"
    tagline="Smart HSE Monitoring"
    description="..."
    features={features}
    slug="visionguard"
    locale={locale}
  />;
  ```

### 3. `DemoBookingCTA.tsx`

- **Purpose**: Editorial-grade booking segment containing forms to request detailed workshops or target architecture consultation.
- **Usage**:

  ```tsx
  import DemoBookingCTA from "@/src/components/omnisync/DemoBookingCTA";

  <DemoBookingCTA locale={locale} />;
  ```

### 4. `TechCapabilityBlock.tsx`

- **Purpose**: Segment for highlighting OMNISYNC's processing pipelines and physical system capabilities.

### 5. `Header.tsx` & `Footer.tsx`

- **Purpose**: Navigation headers and footers supporting dark themes and localized link targets.

---

## Coding Standards

1. **Strict Type Safety**: Always define explicit interfaces for component properties.
2. **Localization First**: Avoid hardcoding text blocks. Retrieve translations via the `locale` parameter or next-intl namespaces.
3. **No Direct Lucide Imports inside Templates**: Map icons dynamically using the helpers in `src/lib/utils/` to ensure uniformity.
