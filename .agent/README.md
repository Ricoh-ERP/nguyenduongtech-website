# Agent Documentation Entry Point

Use this index to load only the context needed for the task. Repository instructions in the current working tree and the code are authoritative when documentation conflicts.

## Homepage work

1. Read [homepage index](homepage/README.md).
2. Read the target section brief from `homepage/sections/`.
3. For shared navigation, inquiry modal, contact/chat, or footer work, read [shared UI](homepage/SHARED_UI.md).
4. For framework, localization, animation, assets, and design constraints, read [homepage tech stack and conventions](homepage/TECH_STACK.md).

Homepage content and section briefs: [homepage/](homepage/README.md).

## Other agent references

- [Task template](tasks/TEMPLATE.md) for task-specific execution notes.
- [API client pattern](patterns/apiClient.md) for frontend API access.
- [Animation pattern](patterns/PerformanceAnimation.md) for the existing CSS entrance-animation wrapper. Homepage scroll choreography is documented separately and uses GSAP.
- [Project architecture](../.ai/README.md) for broader frontend, CMS, and shared-service context.

## Documentation maintenance

- Confirm a statement against code/config before changing it; mark assumptions and illustrative examples clearly.
- Update the relevant homepage brief when section purpose, content source, locale behavior, assets, interaction, or implementation changes.
- Keep the homepage index and section IDs in sync with `frontend/src/app/[locale]/page.tsx` and `HomeIndustrialSections.tsx`.
- Do not treat values in mock data, customer imagery, or animated diagrams as production telemetry or proof of a deployment.
