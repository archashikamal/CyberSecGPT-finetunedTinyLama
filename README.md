# CyberSecGPT: Fine-Tuned TinyLlama Cybersecurity Assistant

CyberSecGPT is a full-stack cybersecurity assistant powered by a fine-tuned **TinyLlama-1.1B** language model (via QLoRA PEFT adaptation). The project consists of a Python Flask REST API backend for model inference and fallback domain responses, alongside a React web application designed with a Security Operations Center (SOC) aesthetic.

---

## Repository Structure

```
TinyLama-finetuned/
├── backend/
│   ├── adapter_config.json          # PEFT/LoRA configuration
│   ├── adapter_model.safetensors    # Fine-tuned model adapter weights
│   ├── chat_template.jinja          # Chat template format specification
│   ├── requirements.txt             # Python backend dependencies
│   ├── server.py                    # Flask REST API server & inference engine
│   ├── tokenizer.json               # Fast tokenizer specification
│   ├── tokenizer_config.json        # Tokenizer configuration settings
│   └── training_args.bin            # Binary training parameters
├── frontend/
│   ├── public/                      # Static assets & favicon
│   ├── src/                         # React components, styles, and state
│   ├── package.json                 # Frontend dependencies and scripts
│   ├── README.md                    # Frontend-specific documentation
│   └── vite.config.js               # Vite build configuration
├── .gitignore                       # Git ignore specifications
└── README.md                        # Project documentation
```

---

## Technical Features

1. **Fine-Tuned LLM Engine**: Built on `TinyLlama/TinyLlama-1.1B-Chat-v1.0` using PEFT / QLoRA for low-latency security assistance.
2. **Asynchronous Model Loading**: Loads base model weights in a non-blocking background thread with built-in CPU/CUDA thread optimizations.
3. **REST API Interface**: Standardized JSON endpoints for prompt ingestion and response delivery.
4. **React SOC Interface**: Dark-themed user interface with live model status indicators, syntax highlighting, markdown rendering, one-click code copy, and keyboard shortcuts.
5. **Offline Resiliency**: Built-in fallback responses and simulated Demo Mode for frontend development and testing when offline.

---

## Getting Started

### Prerequisites

- **Python**: Version 3.10+
- **Node.js**: Version 18+ and `npm` v9+
- **PyTorch**: Recommended with CUDA support for fast GPU inference (CPU fallback supported).

---

### Backend Setup

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```

2. Create and activate a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   # On Windows:
   .\venv\Scripts\activate
   # On Linux/macOS:
   source venv/bin/activate
   ```

3. Install required dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Start the Flask REST API server:
   ```bash
   python server.py
   ```

The backend server runs on `http://localhost:5000` by default.

---

### Frontend Setup

1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```

2. Install Node.js dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables (optional):
   Create a `.env` file in the `frontend` directory if your backend runs on a non-default host/port:
   ```env
   VITE_API_URL=http://localhost:5000
   ```

4. Launch the local development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5173`.

---

## REST API Specification

### Endpoint: `POST /api/chat`

#### Request Payload
```json
{
  "messages": [
    {
      "role": "system",
      "content": "You are CyberSecGPT, a specialized cybersecurity assistant."
    },
    {
      "role": "user",
      "content": "What are the best practices for SSH hardening?"
    }
  ]
}
```

#### Response Payload
```json
{
  "response": "### SSH Hardening Best Practices\n\n1. Disable root login (`PermitRootLogin no`)...\n"
}
```

---

## Health Check Endpoint

### Endpoint: `GET /`

Returns system status and active configuration:
```json
{
  "status": "online",
  "service": "CyberSecGPT REST API",
  "model": "TinyLlama-1.1B Fine-Tuned",
  "endpoint": "POST /api/chat"
}
```

---

## Model Metadata

- **Base Model**: `TinyLlama/TinyLlama-1.1B-Chat-v1.0`
- **Fine-Tuning Framework**: TRL & PEFT (QLoRA)
- **Primary Domain**: Cybersecurity threat analysis, code auditing, vulnerability mitigation, and compliance baselines.

---

## Disclaimer

CyberSecGPT is intended for educational, research, and defensive security posture assessment only. Always verify security recommendations against official standards (NIST, CIS Benchmarks, OWASP) before implementing changes in production environments.