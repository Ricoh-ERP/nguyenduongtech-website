# Task Template (TASK_000.md)

Use this template to define short-lived, task-specific instructions for AI agents.

---

## 🎯 Task Goal

Provide a concise, 1-2 sentence description of what this task accomplishes and the context.

---

## 📋 Acceptance Criteria

- [ ] Criterion 1: Describe expected behavior.
- [ ] Criterion 2: Describe edge cases to handle.
- [ ] Criterion 3: Performance thresholds (e.g. no main thread animation).
- [ ] Criterion 4: Localization checks (e.g. key exists in vi.json / en.json).

---

## 📂 Affected Components & Files

List all files that will be modified or created:

- `[MODIFY]` `frontend/src/components/...`
- `[NEW]` `frontend/src/components/...`

---

## 🛡️ Verification Plan

Detail how the changes will be verified:

1. **Types Verification**: Run `npx tsc --noEmit`.
2. **Lint Checks**: Run `npm run lint`.
3. **Manual Validation Steps**: Run dev server, visit specific route, inspect element state.
