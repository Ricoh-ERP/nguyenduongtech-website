# Smart Workstation Line (`nd-smart-station`)

## Purpose and audience

Present a modular way to digitize existing manufacturing workstations without suggesting that legacy machinery must be replaced.

## Current content and implementation

The `stations` array in `HomeIndustrialSections.tsx` defines four station profiles: Test, Binding, AI Vision, and Warranty. The section pairs an illustrative shop-floor image (`/industries/smart-workstation.webp`) with station descriptions and profile codes; GSAP scroll reveal is attached to the station list.

## Review constraints

- Preserve the four workflow roles and the “add capability to existing lines” positioning.
- Do not invent hardware specifications, compatibility, test results, or a deployment claim.
- Keep the illustrative-image caption, responsive layout, and locale parity.
