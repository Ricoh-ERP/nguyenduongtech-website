# ND-IoT Platform Ecosystem (`nd-iot-platform`)

## Purpose and audience

Explain the platform's three deployment/processing tiers to IT, OT, and factory infrastructure decision makers.

## Current content and implementation

The `edgeLayers` array in `HomeIndustrialSections.tsx` defines:

1. **ND IoT Edge Plug** — field/IPC edge processing and protocol translation.
2. **ND IoT Hub Enterprise** — on-premise factory coordination and application connectivity.
3. **ND IoT Hub Smart Infra** — Docker-based remote/cloud deployment.

The section pairs an infrastructure image (`/industries/server-infrastructure.webp`) with numbered tier descriptions and a GSAP scroll reveal.

## Review constraints

- Keep the tiers and their deployment contexts distinct. Do not imply all deployments run in cloud or on-premise unless copy says so.
- Protocol and application names are marketing/technical claims; confirm current support before changing them.
- The server image is illustrative. Preserve VI/EN parity and responsive content order.
