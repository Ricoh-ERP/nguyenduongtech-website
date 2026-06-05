# OMNISYNC AI 3-Layer Memory Architecture

This directory holds the token-optimized, hierarchical context system of the OMNISYNC AI repository.

---

## ⚠️ Mandatory AI Agent Action

Before executing **any** modification, the AI agent must read the entry point and state the following confirmation statement:

```text
"I have fully understood the system through the provided documentation."
```

---

## 📐 Reading Principle: Top-to-Bottom
> **AI Instruction**: Start loading documentation from Layer 1. Proceed down the hierarchy, and **STOP** loading files as soon as you have sufficient context to execute your current task. This prevents token bloat.

```
+-------------------------------------------------------------------------+
|                       LAYER 1: PROJECT BRAIN                            |
|             Read once per session. Global rules and setups.             |
|  [CLAUDE.md]  [ARCHITECTURE.md]  [PRODUCT.md]  [DECISIONS.md]  [ENV_MAP.md] |
+-------------------------------------------------------------------------+
                                     │
                                     ▼
+-------------------------------------------------------------------------+
|                        LAYER 2: DOMAIN MAPS                             |
|              Load only when touching a specific codebase area.           |
|      [frontend/DOMAIN.md]      [cms/DOMAIN.md]      [shared/DOMAIN.md]  |
+-------------------------------------------------------------------------+
                                     │
                                     ▼
+-------------------------------------------------------------------------+
|                       LAYER 3: TASK CONTEXT                             |
|         Load only during task execution. Short-lived instructions.       |
|    .agent/tasks/     │      .agent/patterns/      │     .agent/context/ |
+-------------------------------------------------------------------------+
```

---

## 📁 Document Index

### Layer 1: Project Brain (Global)
* **[CLAUDE.md](file:///Users/hoabui/Desktop/ai-enterprise/.ai/CLAUDE.md)**: Coding styles, naming conventions, import ordering, and performance budgets.
* **[ARCHITECTURE.md](file:///Users/hoabui/Desktop/ai-enterprise/.ai/ARCHITECTURE.md)**: Network data flows, API parameters (`status=draft`/`published`), and auth layers.
* **[PRODUCT.md](file:///Users/hoabui/Desktop/ai-enterprise/.ai/PRODUCT.md)**: Business positioning, 4-layer stack, track specifications, and copy rules.
* **[DECISIONS.md](file:///Users/hoabui/Desktop/ai-enterprise/.ai/DECISIONS.md)**: Key ADR (Architecture Decision Record) choices and migrations logs.
* **[ENV_MAP.md](file:///Users/hoabui/Desktop/ai-enterprise/.ai/ENV_MAP.md)**: Environmental variable registry and scope bounds.

### Layer 2: Domain Maps (Sub-folders)
* **[frontend/DOMAIN.md](file:///Users/hoabui/Desktop/ai-enterprise/.ai/frontend/DOMAIN.md)**: Page routing structures, components, and design system variables.
* **[cms/DOMAIN.md](file:///Users/hoabui/Desktop/ai-enterprise/.ai/cms/DOMAIN.md)**: Strapi v5 collection fields, webhook configurations, and database seeders.
* **[shared/DOMAIN.md](file:///Users/hoabui/Desktop/ai-enterprise/.ai/shared/DOMAIN.md)**: Shared API client fetch hooks, revalidation maps, and TS types.

### Layer 3: Task Context (Short-lived)
* **[.agent/tasks/](file:///Users/hoabui/Desktop/ai-enterprise/.agent/tasks/)**: Acceptance criteria and files checklist per ticket.
* **[.agent/patterns/](file:///Users/hoabui/Desktop/ai-enterprise/.agent/patterns/)**: Reusable code snippets (fetch patterns, animation wrappers).
* **[.agent/context/](file:///Users/hoabui/Desktop/ai-enterprise/.agent/context/)**: Sprint progress trackers (`current_sprint.md`, `known_issues.md`, `progress_log.md`).
