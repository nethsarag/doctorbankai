<div align="center">

<img src="docs/readme/banner.svg" alt="Doctor Bank AI: Intelligent Banking, Reimagined with Gemini" width="100%">

![Gemini](https://img.shields.io/badge/Google_Gemini-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js_16-111315?style=for-the-badge&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-9B72CB?style=for-the-badge&logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-D96570?style=for-the-badge&logo=postgresql&logoColor=white)

[The problem](#-the-problem) · [Features](#-what-it-does) · [How it works](#-how-it-works) · [Try it](#-judges-try-this) · [Setup](#-quick-start) · [Team](#-team)

</div>

## 🎯 The problem

Bank loan forms are long, banking terms are intimidating, and comparing offers takes time. **Doctor Bank AI** is a Gemini-powered banking assistant for Sri Lanka that helps people understand, compare and prepare before they visit a bank.

## ✨ What it does

| | Feature | What you get |
|---|---|---|
| 📄 | **PDF form filling** | Upload a loan form, answer plain-language questions, download the filled PDF |
| 📊 | **Bank rate comparison** | Loan and deposit comparisons across 9 Sri Lankan banks |
| 🧮 | **Loan planning** | EMI, debt-to-income affordability and document checklists |
| 🎙️ | **Live voice** | Real-time two-way conversation using the Gemini Live API |
| 🎓 | **Academy and dashboard** | Built-in guides and a personal dashboard |

> [!NOTE]
> The bundled bank rates are **sample data** for demonstration, not live or official rates.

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

1. Open **Launch Banking Studio** and attach the sample form at [`public/bank_form.pdf`](public/bank_form.pdf).
2. Ask: *“Compare personal loan rates from BOC and Sampath.”*
3. Ask: *“I earn LKR 200,000 and pay 30,000 in loans. What can I afford?”*
4. Open **Gemini Live Voice** and ask a question out loud.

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
