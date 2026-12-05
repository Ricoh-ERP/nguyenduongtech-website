# Homepage Shared UI

This guide covers elements that affect multiple homepage sections or the page shell. Read the section-specific brief as well when changing a section anchor or CTA destination.

## Composition and owners

- `frontend/src/app/[locale]/layout.tsx`: localized page shell; renders `Header`, `Footer`, `TopProgressBar`, and `FloatingContactWrapper` around the route content.
- `frontend/src/components/omnisync/Header.tsx`: site header, locale switch, portal link, responsive menu state, and desktop/mobile homepage navigation.
- `frontend/src/components/omnisync/HomepageNavigation.tsx`: anchor menu groups for hero, factory solutions, AI, equipment, partners, and capabilities. Links must match section IDs in the homepage index.
- `frontend/src/components/omnisync/HomepageInquiryModal.tsx`: shared Radix Dialog wrapper around `InquiryForm`.
- `frontend/src/components/omnisync/DemoBookingCTA.tsx`: homepage CTA and modal launcher. The page wrapper exposes `id="contact"` through the component's root.
- `frontend/src/components/floating-contact/` and `frontend/src/components/chat-widget/`: floating contact actions and AI chat experience, configured at the locale layout.

## Inquiry modal behavior

- `openHomepageInquiryModal()` dispatches the `nd-system:open-inquiry` browser event. It accepts an optional validated `inquiryType` detail; callers without options continue to select `ready-made`. The modal listens for the event and opens.
- Opening `/${locale}#contact` on the homepage also opens the modal; closing it clears the hash while preserving the current path and query string.
- The CTA opens the modal directly when already on the homepage; from other pages it navigates to the localized homepage contact hash.
- `track` query values can select the initial inquiry type (`ready-made`, `custom-build`, `partnership`, or `other`). Preserve this contract if changing CTA links or modal routing.
- Enterprise AI opens the same modal with `custom-build`; do not add a new form route, API, or CMS enum for this section.

## Navigation and accessibility

- Desktop dropdowns support pointer hover, keyboard focus, delayed close, and Escape dismissal; retain these behaviors when changing their geometry or timing.
- Mobile navigation is a separate presentation and closes after navigation. Keep section IDs, localized labels, and menu destinations aligned with the index.
- Keep accessible names, `aria-expanded`, dialog semantics, visible focus styles, and touch-sized mobile controls.
- Header styling differs between the homepage and other routes. Avoid unintentionally changing global non-homepage appearance during a homepage-specific update.
