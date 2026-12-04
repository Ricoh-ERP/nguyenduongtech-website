# TracePrint & Edge Printing/Marking (`traceprint`)

## Purpose and audience

Show manufacturing and quality teams how product identification can connect MES/WMS data to label printing, RFID encoding, direct marking, verification, and trace records.

## Current content and implementation

- Content and section markup live in `HomeIndustrialSections.tsx`; the `traceFeatures` array has five stages: barcode/QR labels, RFID print/encode, laser DataMatrix, OT hardware connection, and verify/trace log.
- The visual is a two-column editorial panel: Vietnamese industry image on the left and numbered workflow on the right.
- Image: `/industries/traceprint-line.webp`. The caption marks it as illustrative and not a specific factory.
- `[data-gsap-process]` and `[data-gsap-step]` enable the shared GSAP scroll reveal.

## Review constraints

- Keep the sequence clear and preserve the distinction between printing/marking, encoding, inspection, and trace logging.
- Do not imply a specific customer deployment or guaranteed duplicate-prevention outcome without approved evidence.
- Preserve the illustrative-image disclaimer, responsive image sizing, and VI/EN copy.
