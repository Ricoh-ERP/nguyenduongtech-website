# AI Documentation Index

Use repository-relative links so this documentation works across developer machines.

## Reading order

1. Read [project conventions](CLAUDE.md) and [architecture](ARCHITECTURE.md) for broad changes.
2. Read the relevant domain map: [frontend](frontend/DOMAIN.md), [CMS](cms/DOMAIN.md), or [shared services](shared/DOMAIN.md).
3. For homepage work, use the task-focused [agent entry point](../.agent/README.md) and its [homepage map](../.agent/homepage/README.md). The homepage map and current source code take precedence over legacy page descriptions in older docs.
4. Read [product context](PRODUCT.md) when editing business messaging. Read [environment map](ENV_MAP.md) before changing configuration.
5. Use [decisions](DECISIONS.md) for recorded architecture decisions.

## Agent context

`.ai/` holds broader project and domain context. `.agent/` holds task-focused maps, reusable implementation patterns, and short-lived work context. Load only the documents needed for the task.
