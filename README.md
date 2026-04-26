# 🧠 AI-First CRM – HCP Interaction Module

An AI-powered Customer Relationship Management (CRM) system designed for pharmaceutical sales representatives to log interactions with Healthcare Professionals (HCPs) using either a structured form or an AI chat interface.

---

## 🚀 Objective

To design and implement a **Log Interaction Screen** that allows users to:

- Log HCP interactions manually via a form
- Use an AI assistant to convert natural language into structured CRM data
- Automatically populate form fields using AI
- Store interaction data in a database

---

## 🏗️ Tech Stack

- **Frontend:** React (Vite)
- **State Management:** React Hooks (can be extended to Redux)
- **Backend:** FastAPI (Python)
- **AI Agent Framework:** LangGraph
- **LLM:** Groq (llama-3.3-70b-versatile)
- **Database:** SQLite (easily switchable to PostgreSQL/MySQL)
- **Styling:** CSS + Google Inter Font

---

## ✨ Key Features

### 📝 1. Log Interaction (Form)
- HCP Name
- Interaction Type (Meeting / Call / Email)
- Date & Time
- Attendees
- Topics Covered
- Notes
- Materials Shared
- Samples Distributed
- Sentiment Analysis
- Outcomes
- Follow-up Actions

---

### 🤖 2. AI Chat Assistant
- Accepts natural language input  
  _Example:_  
  `Met Dr Sharma, discussed Product X, follow up next week`

- Extracts:
  - Doctor Name
  - Interaction Type
  - Notes
  - Follow-up

- Automatically fills the form fields

---

### 🔄 3. AI Autofill Workflow
User Input → AI Chat → LangGraph Agent → Tool Execution → LLM Extraction → Form Autofill → Database Save

---

## 🧠 LangGraph Agent

The **LangGraph agent** orchestrates the workflow by:

- Receiving user input
- Determining the appropriate tool to execute
- Managing structured data extraction using LLM
- Returning processed output to the frontend

---

## 🛠️ Tools Implemented

### 1. Log Interaction Tool
- Uses LLM to extract structured data
- Saves interaction into database

### 2. Edit Interaction Tool
- Updates existing interaction records

### 3. Summarize Tool
- Generates concise summaries of notes

### 4. Sentiment Tool
- Determines sentiment (Positive / Neutral / Negative)

### 5. Follow-up Tool
- Suggests next actions or follow-up timelines

---

## 🔐 Security

- API keys are stored using **environment variables**
- `.env` file is excluded via `.gitignore`

```env
GROQ_API_KEY=your_api_key_here