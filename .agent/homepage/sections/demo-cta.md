# Demo Booking CTA (`contact`)

## Purpose and audience

Convert interested visitors into an integration consultation/inquiry and collect their business context through the shared inquiry form.

## Current content source

`page.tsx` passes `cta_title`, `cta_subtitle`, and `cta_button_text` from `getHomepage(locale)` into `DemoBookingCTA`. The query currently returns `MOCK_HOMEPAGE`; Strapi fetching is commented out. The mock CTA copy still refers to AI/OMNISYNC and is legacy relative to the current ND System homepage. The component falls back to `next-intl` `home.cta` messages when props are absent.

## Implementation and behavior

- CTA visual and click handling: `frontend/src/components/omnisync/DemoBookingCTA.tsx`.
- Modal: `HomepageInquiryModal.tsx`, wrapping `InquiryForm` in the Radix Dialog primitive.
- On homepage, the button dispatches `nd-system:open-inquiry`; elsewhere it navigates to `/${locale}#contact`. Direct homepage `#contact` navigation also opens the modal.
- CTA background image: `/sfactory/smart-factory-floor.webp`.

## Review constraints

- Keep CTA copy aligned with ND System's factory integration positioning in both locales. If changing CTA source, update the real active source and document whether it is mock, CMS, or message catalog data.
- Preserve modal close/hash behavior, initial inquiry type query values, accessible dialog flow, and responsive layout.
- Do not describe the form as a Strapi-backed homepage form; its active rendering and submission path should be verified in the relevant contact component before any such claim.
