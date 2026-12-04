# Source evidence and provenance

## User-supplied references
- `factory-seven-layers.png`: image provided by user. **Art-direction target**, depicts seven stacks L1→L7, machine-floor to AI/Data Lake, labels on left, highly detailed cyan/orange industrial 2.5D illustration.
- `pasted-svg-animation.html`: user's pasted markup. Technical evidence confirms inline SVG groups, isometric transform matrices, CSS class/animation-delay control, SVG moving boxes and scene opacity/visibility stacking, Tailwind layout. It **does not include** underlying stylesheets or JavaScript source, so exact runtime GSAP presence is unproven. GSAP is deliberately chosen for new feature.

## Official technical references (verify current docs during implementation)
- GSAP ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- GSAP React guide: https://gsap.com/resources/React/
- Official GSAP React skill: https://github.com/greensock/gsap-skills/tree/main/skills/gsap-react
- SVG overview: https://developer.mozilla.org/en-US/docs/Web/SVG
- SVG animate: https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/animate
- CSS motion accessibility: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
- Next.js documentation: https://nextjs.org/docs
- Playwright: https://playwright.dev/docs/intro

## Key difference from previous asset-based plan
The **user has explicitly selected SVG + GSAP**. Therefore do NOT download Sketchfab GLB, GitHub 3D engines, Blender models, Three.js dependencies, or use real-time 3D scene approaches. The goal is convincing 2.5D animation using vector drawing and tweened transforms.
