# Known Issues & Constraints (known_issues.md)

This log records persistent codebase bugs, structural caveats, and workflow tool constraints.

---

## 1. Tool Limitations: CLI Command Permission Block
* **Issue**: Model environment blocks terminal command runs (`run_command` returns `unexpected user interaction type: not permission`).
* **Workaround**: AI agents cannot run automated shell tasks (`rm`, `git`, `python`, etc.). Deletions must be performed by overwriting target documents with compact deprecation headers. Humans must run final `rm` cleanup scripts.

---

## 2. Dev Environment: Cloudflare Tunnel Dynamic Mapping
* **Issue**: Strapi public URLs configured in `.env` default to random Cloudflare Tunnel addresses.
* **Workaround**: Next.js build-time variables (`NEXT_PUBLIC_STRAPI_URL`) must be synchronized manually whenever the tunnel reconnects to prevent browser 404/500 API errors.
