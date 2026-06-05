# OMNISYNC AI Environment Variable Index (ENV_MAP.md)

This map defines all environment variables required by the Next.js frontend and Strapi backend. Missing variables will crash the server boot sequences.

---

## 1. Strapi CMS Configuration

| Variable Name | Scope | Description / Expected Value |
| :--- | :--- | :--- |
| `STRAPI_APP_KEYS` | Backend (Runtime) | Secret keys used by Koa to sign cookies. |
| `STRAPI_API_TOKEN_SALT` | Backend (Runtime) | Salt value used to hash API tokens. |
| `STRAPI_ADMIN_JWT_SECRET`| Backend (Runtime) | Secret key to sign Strapi Admin UI JWT tokens. |
| `STRAPI_JWT_SECRET` | Backend (Runtime) | Secret key to sign User JWT tokens. |
| `STRAPI_PORT` | Backend (Runtime) | Port number (Default: `1337`). |
| `STRAPI_PUBLIC_URL` | Backend (Runtime) | Public URL (Cloudflare tunnel endpoint). |
| `CLOUDFLARE_TUNNEL_HOST` | Backend (Runtime) | CORS host restriction domain. |

---

## 2. Database connection Configuration

| Variable Name | Scope | Description / Expected Value |
| :--- | :--- | :--- |
| `POSTGRES_DB` | DB Container / Backend | Database name (e.g. `dental_cms_strapi`). |
| `POSTGRES_USER` | DB Container / Backend | DB Master username (e.g. `postgres`). |
| `POSTGRES_PASSWORD` | DB Container / Backend | DB Master password. |
| `POSTGRES_HOST` | Backend (Runtime) | Host name of database container (`postgres`). |
| `POSTGRES_PORT` | Backend (Runtime) | DB Connection port (`5432`). |

---

## 3. Frontend Configurations

### Build-Time (Baked in, prefixed with `NEXT_PUBLIC_`)
| Variable Name | Scope | Description / Expected Value |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_STRAPI_URL` | Frontend (Build-time) | Endpoint of Strapi API. |
| `NEXT_PUBLIC_STRAPI_API_TOKEN` | Frontend (Build-time) | Public-facing API token for query authorizations. |
| `NEXT_PUBLIC_SERVER_URL` | Frontend (Build-time) | Base address of the Next.js frontend. |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY`| Frontend (Build-time) | Public site key for Google ReCaptcha validation. |
| `NEXT_PUBLIC_CHAT_WS_URL` | Frontend (Build-time) | WS address for the chatbot (wss://...). |

### Server-Side Runtime (Not baked in)
| Variable Name | Scope | Description / Expected Value |
| :--- | :--- | :--- |
| `STRAPI_URL` | Frontend (Runtime) | Server-side endpoint of Strapi (can be local IP). |
| `NEXT_PREVIEW_SECRET` | Frontend (Runtime) | Token string used to authorize draft preview mode. |
| `RECAPTCHA_SECRET_KEY` | Frontend (Runtime) | Secret key to verify recaptcha submissions on server. |

---

## 4. SMTP Email Configuration (Runtime)

* **`SMTP_HOST`**: SMTP mail server (e.g., `smtp.gmail.com`).
* **`SMTP_PORT`**: SMTP port (e.g., `587`).
* **`SMTP_SECURE`**: SSL/TLS toggle flag (`false` for port 587 STARTTLS).
* **`SMTP_USER`**: Auth account email.
* **`SMTP_PASSWORD`**: Auth account app-specific password.
* **`EMAIL_FROM`**: Sender email header.
* **`EMAIL_FROM_NAME`**: Sender display name.
* **`EMAIL_TO_ADMIN`**: Recipient email for administrative alerts.
* **`EMAIL_TO_STAFF`**: Recipient email for standard staff alerts.
* **`EMAIL_ENABLED`**: Toggle flag (`true`/`false`) to enable/disable outbox tasks.
