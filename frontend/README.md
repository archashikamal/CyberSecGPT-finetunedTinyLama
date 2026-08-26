# CyberSecGPT Frontend

A modern, high-aesthetic React interface for CyberSecGPT — an enterprise cybersecurity assistant fine-tuned on TinyLlama-1.1B.

Designed with a Security Operations Center (SOC) dark aesthetic, markdown formatting, syntax copy helpers, keyboard shortcuts, error resiliency, and full chat turn context management.

---

## Quick Setup & Installation

### 1. Prerequisites
Ensure Node.js (v18+) and npm (v9+) are installed on your machine.

### 2. Install Dependencies
Navigate into the `frontend` directory and install packages:

```bash
cd frontend
npm install
```

### 3. Environment Variable Configuration
The frontend communicates with a REST API backend. The API base URL is controlled via the `VITE_API_URL` environment variable.

Create a `.env` file in the `frontend` folder (or copy from `.env.example`):

```env
VITE_API_URL=http://localhost:5000
```

> **Note**: Do not hardcode API endpoints in the source files. Update `VITE_API_URL` if your REST server runs on a different host or port (e.g. `http://127.0.0.1:8000`).

### 4. Run Development Server

```bash
npm run dev
```

Vite will start the local development server (typically at `http://localhost:5173`).

### 5. Build for Production

```bash
npm run build
```

This compiles optimized assets into the `dist/` directory.

---

## Backend REST API Contract

The frontend issues HTTP `POST` requests to `${VITE_API_URL}/api/chat`.

### Request Format
```json
{
  "messages": [
    {
      "role": "system",
      "content": "You are CyberSecGPT, a specialized cybersecurity assistant. Give accurate, technically detailed answers, and point users to official standards/documentation when appropriate. Avoid unsupported claims."
    },
    {
      "role": "user",
      "content": "How do I harden an SSH server?"
    }
  ]
}
```

*Note: The frontend automatically ensures the fixed system prompt is always injected as the first item in the `messages` array payload.*

### Response Format
```json
{
  "response": "### Hardening SSH Server\n\n1. Disable root login in `/etc/ssh/sshd_config`...\n"
}
```

---

## Features & Architecture

1. **Dark Security Aesthetic**: Deep slate background (`#070a12`), electric cyan accents (`#00f2fe`), and JetBrains Mono code fonts.
2. **Context Retention**: Full multi-turn conversation history is stored in React state and sent with every payload.
3. **Markdown & Code Snippets**: Render markdown headers, lists, tables, inline code, and syntax blocks with a one-click **Copy Code** button.
4. **Resilient Error Recovery**: Visible connection error alerts with **Retry** and built-in **Demo Mode** fallback toggle for offline testing.
5. **Sticky Control Bar**: Keyboard shortcut support (`Enter` to send, `Shift+Enter` for line break), auto-resizing textarea, and quick inquiry chips.
6. **New Chat**: Easily clear the visual state and reset turn history.

---

## Component Directory Structure

- `src/App.jsx` - Core chat logic, state control, payload construction, API handling, and auto-scroll ref.
- `src/components/Header.jsx` - Title bar, model tag, live status indicator, and New Chat action.
- `src/components/ChatMessage.jsx` - Renders User (right) and Assistant (left) bubbles with markdown parsing.
- `src/components/ThinkingIndicator.jsx` - Animated pulse dots and cyber scanner effect during inference.
- `src/components/ErrorMessage.jsx` - Network/API error banner with quick recovery buttons.
- `src/components/ChatInput.jsx` - Sticky textarea control bar with quick prompts and keyboard shortcuts.
- `src/components/Footer.jsx` - Mandatory security disclaimer footer.
- `src/index.css` & `src/App.css` - CSS design tokens, custom scrollbars, dark theme variables, and animations.
