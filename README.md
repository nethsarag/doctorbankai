<div align="center">

<img src="docs/readme/banner.svg" alt="Doctor Bank AI: Intelligent Banking, Reimagined with Gemini" width="100%">

![Gemini](https://img.shields.io/badge/Google_Gemini-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js_16-111315?style=for-the-badge&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-9B72CB?style=for-the-badge&logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-D96570?style=for-the-badge&logo=postgresql&logoColor=white)

[The problem](#-the-problem) · [Why us](#-why-were-different) · [Features](#-what-it-does) · [How it works](#-how-it-works) · [Try it](#-judges-try-this) · [Setup](#-quick-start) · [Team](#-team)

</div>

## 🎯 The problem

Bank loan forms are long, banking terms are intimidating, and comparing offers takes time. **Doctor Bank AI** is a Gemini-powered banking assistant for Sri Lanka that helps people understand, compare and prepare before they visit a bank.

## 🏆 Why we're different

> [!IMPORTANT]
> **Our AI is grounded in our own curated Sri Lankan bank database**, not only in what a general model remembers.

```mermaid
flowchart LR
    D[("🇱🇰 Our curated<br/>bank rate database")] --> T["Function calling<br/>and prompt context"]
    T --> G["✨ Gemini agents"]
    G --> A["Answer based on<br/>our data"]
    style D fill:#4285F4,color:#fff
    style G fill:#9B72CB,color:#fff
    style A fill:#D96570,color:#fff
```

| | A general chatbot on its own | Doctor Bank AI |
|---|---|---|
| **Bank data** | Model memory or open web | A dataset our team controls, covering 9 Sri Lankan banks |
| **Updates** | Depends on the model or search | Edit one JSON file and redeploy, no retraining |
| **Calculations** | Often worked out in free text | EMI and affordability computed in code |
| **Loan forms** | General guidance | Interview, field mapping and a filled PDF |
| **Sensitive data** | Depends on the user | Instructed not to ask for NIC, account or card numbers |

## ✨ What it does

| | Feature | What you get |
|---|---|---|
| 📄 | **PDF form filling** | Upload a loan form, answer plain-language questions, download the filled PDF |
| 📊 | **Bank rate comparison** | Loan and deposit comparisons across 9 Sri Lankan banks |
| 🧮 | **Loan planning** | EMI, debt-to-income affordability and document checklists |
| 🎙️ | **Live voice** | Real-time two-way conversation using the Gemini Live API |
| 🎓 | **Academy and dashboard** | Built-in guides and a personal dashboard |

> [!NOTE]
> Rates were compiled on **10 December 2026**, mainly from the third-party comparison site anybanq.lk. Loan figures are advertised starting rates. Confirm with the bank before deciding.

## 🧠 How it works

<div align="center">
<img src="docs/readme/agents.svg" alt="A coordinator routes each request to the Form Filler, Rate Analyst or Loan Advisor agent" width="100%">
</div>

The coordinator follows the **Agent Development Kit (ADK) pattern**. Clear requests are routed by keyword signals to save time. Ambiguous ones are classified with Gemini Structured Outputs.

**Gemini function calling tools:** `compare_bank_rates` · `get_bank_details` · `calculate_emi` · `assess_loan_affordability` · `get_document_checklist`

### Live voice flow

```mermaid
sequenceDiagram
    participant U as Browser
    participant S as Next.js server
    participant G as Gemini Live API
    U->>S: Request voice session
    S->>G: Create short-lived token
    G-->>S: Ephemeral token
    S-->>U: Token (API key stays on server)
    U->>G: Two-way audio
    G-->>U: Spoken answers
```

## 🛡️ Responsible by design

The assistant is instructed never to ask for or store NIC, passport, account or card numbers, PINs, passwords or OTPs. Users add sensitive details by hand after downloading the form.

## 🧪 Judges, try this

1. Ask: *“Compare personal loan rates from BOC and Sampath.”*
2. Ask: *“I earn LKR 200,000 and pay 30,000 in loans. What can I afford?”*
3. Open **Gemini Live Voice** and ask a question out loud.

## 🧱 Tech stack

| Layer | Tools |
|---|---|
| AI | `@google/genai`, Gemini 2.5 models, Gemma 3 27B, Gemini Live API |
| Web | Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion |
| Documents | `pdf-lib`, `unpdf` |
| Data and auth | PostgreSQL, Prisma, NextAuth, Google sign-in |
| Operations | Sentry, Docker (Cloud Run ready), Netlify config, optional Vertex AI |

## 🚀 Quick start

```bash
cp env.example .env.local   # then fill in your keys
npm install
npx prisma db push
npm run dev                 # http://localhost:3000
```

Required: `GEMINI_API_KEY`, `DATABASE_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `GOOGLE_CLIENT_ID`, `NEXT_PUBLIC_GOOGLE_CLIENT_ID`. For Vertex AI, set `GOOGLE_GENAI_USE_VERTEXAI=true` and your project details.

## 👥 Team

| Nethsara Gunathilaka | Indunil Kavishka | Thaksala Madhuwantha |
|:---:|:---:|:---:|
| Lead Developer | AI Engineer | UI/UX Designer |
| [LinkedIn](https://www.linkedin.com/in/dumidu-gunathilaka/) | [LinkedIn](https://www.linkedin.com/in/indunil-kavishka) | [LinkedIn](https://www.linkedin.com/in/thaksalamadhuwantha) |
