# Dental AI Assistant Widget: Capabilities & Specifications

The **Dental AI Assistant Widget** is a premium, real-time interactive chatbot embedded within the `dental-frontend` application. It provides patients and users with an intelligent, document-aware agent that answers clinical and clinic-specific questions.

This document details the architectural details, communication protocols, UI capabilities, and data flows that define the widget.

---

## 🏗️ Architectural Overview

The widget follows a hybrid architectural model, leveraging React Client Components for UI orchestration and a native **WebSocket connection simulating the Socket.IO v4 protocol** to achieve lightweight, high-performance streaming.

```
┌────────────────────────────────────────────────────────┐
│                    React Frontend                      │
│ ┌───────────────┐     ┌──────────────┐                 │
│ │  ChatWidget   │ ──► │  ChatPanel   │                 │
│ └───────┬───────┘     └──────────────┘                 │
│         │ (hooks)                                      │
│         ▼                                              │
│ ┌───────────────┐     ┌──────────────┐                 │
│ │ useChatSocket │ ──► │ chatSocketSvc│                 │
│ └───────────────┘     └───────┬──────┘                 │
└───────────────────────────────┼────────────────────────┘
                                │ (WebSocket: ws:// / wss://)
                                ▼
┌────────────────────────────────────────────────────────┐
│                    AI Agent Server                     │
│               (Socket.IO/Engine.IO Path)               │
└────────────────────────────────────────────────────────┘
```

---

## 📡 Communication & Network Protocol

Instead of pulling in a heavy Socket.IO client library, the frontend implements a lightweight, native WebSocket handler (`chatSocketService.ts`) configured to mimic the **Engine.IO / Socket.IO v4 framing**.

### 1. Connection Upgrades
When connecting, the client rewrites the base WebSocket URL to hit the Socket.IO transport endpoint:
* **Raw URL**: `ws://<host>/api/ws`
* **Transformed URL**: `ws://<host>/socket.io/?EIO=4&transport=websocket`

It also performs auto-upgrades from `ws://` to `wss://` if the page is loaded over HTTPS to prevent **Mixed Content block security errors**.

### 2. Handshake and Heartbeat
* **Handshake**: Upon connection, the client issues the string `"40"`, signaling a Socket.IO namespace connection.
* **Heartbeat Keeping**: The server issues `ping` frames (`"2"`) periodically. The client responds with `pong` frames (`"3"`) to prevent timeout disconnection.
* **Namespace confirmation**: Successful namespace registration returns `"40"`. Event messages are prefixed with `"42"`.

---

## 🔄 AI Agent Event Stream Lifecycle

The agent server streams granular lifecycle events back to the client during processing. Each event carries the `"42"` prefix followed by a JSON array containing `[event_name, data]`.

| Server Event | Description | Client Action / State Change |
| :--- | :--- | :--- |
| `execution_started` | Server acknowledged and queued query | Sets `isLoading = true`, showing a glowing pulse indicator |
| `agent_thinking` | Agent is executing a tool or processing step | Displays a thinking status subtitle (e.g., "Searching database...") |
| `response_chunk` | Real-time text chunk is streamed | Appends text incrementally to `streamingResponse` |
| `execution_complete` | Final complete response is returned | Appends complete message to message list; resets loading/streaming state |
| `execution_error` / `error` | Processing failed on the backend | Appends an error message card to the chat panel |

---

## 📦 Request Payload Capabilities (RAG & Visuals)

When a query is dispatched via the `execute` event, the client submits a structured JSON payload packed with system variables, user metadata, and contextual documents:

```json
[
  "execute",
  {
    "version": "v1.0",
    "query": "User query text (Chuyển câu trả lời sang tiếng anh)",
    "session_id": "frontend_3cf1f967-b90c-485f-a612-d61a5aafa2a9",
    "user_id": "f68076d8-2f0c-4964-b6ab-806de4a74fa5",
    "channel_id": "frontend_channel",
    "available_files": [
      "file-1779272882130-p8c0tfhh2",
      "file-1779272916328-ss4p7hkt0",
      "file-1779272955902-tbq7xlgfk",
      "file-1779272977185-uhytc6dr0",
      "file-1779273001226-t8pp8j6w0",
      "file-1779273029669-y5y01q6oy",
      "file-1779273066143-upx3zxwuu",
      "file-1779273079360-cimjzxb2k",
      "file-1779273103996-iwg684qkf",
      "file-1779273128051-dn2cjtjb2"
    ],
    "images": [],
    "llm_model": "neura-2.0-flash",
    "user_info": {
      "firstName": "Bùi",
      "lastName": "Văn Hoá"
    }
  }
]
```

### Key Request Capabilities:
1. **Document-Aware RAG**: Passes an array of **10 pre-loaded clinic document IDs** (`available_files`) to the agent, granting the model instant access to internal medical guidelines, clinic pricing, and schedules.
2. **Multimodal Analysis**: Supports image arrays (`images`), allowing patients to upload images of their dental conditions or X-rays.
3. **Model Selection**: Uses the high-speed `neura-2.0-flash` model.
4. **User & Session Tracking**: Passes authenticated `user_info` and a stable session identifier generated per widget lifecycle to maintain session context.
5. **Implicit Prompt Routing**: Appends instructions to translate final outputs to English dynamically.

---

## 🎨 Interactive UI Capabilities

The frontend user interface is modularized into dedicated components:

* **ChatLauncherButton**: A floating trigger button anchored to the bottom right. Features notifications, dynamic icons, and respect for mobile layout hides.
* **ChatPanel**: An expandable, sliding panel representing the active chat session.
  * **Maximization (`isMaximized`)**: Supports toggling into full-screen mode to provide comfortable reading of tabular data, lists, or large medical explanations.
* **ChatQuickReplies**: Interactive prompt badges showing suggested questions based on context. Clicking a quick reply auto-submits it.
* **ChatMarkdown**: An editorial-grade markdown parser that dynamically formats raw responses into styled text, bullet lists, bold text, blockquotes, and tables.
* **ConnectionStatusBadge**: A subtle indicator displaying connection health:
  * `Idle` / `Connecting` (Gray / Yellow blinking)
  * `Connected` (Green indicator)
  * `Reconnecting` (Orange blinking)
  * `Error` / `Disconnected` (Red warning indicator)

---

## 🛡️ Fault Tolerance & Resilience

* **Exponential Backoff Reconnection**: Upon disconnection, the widget attempts auto-reconnections utilizing backoff delays (`2s`, `5s`, `10s`) for a maximum of 3 retries.
* **Enforced Connection Timeout**: Prevents hung socket processes by setting a `10s` connection timeout window. If the connection cannot be established, it falls back to a reconnect prompt immediately.
* **Hydration Protection**: Implements mount hooks to ensure server-side rendering (SSR) mismatch safety.
