import json
import os
from dotenv import load_dotenv
from groq import Groq

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))


def extract_interaction(text: str):
    try:
        prompt = f"""
You are an AI assistant extracting structured CRM data from doctor interactions.

Extract the following fields:

- hcp_name → doctor's name (e.g., Dr Sharma, Dr Mehta)
- interaction_type → Meeting / Call / Email (infer from context)
- notes → key discussion summary (short)
- follow_up → follow-up timing if mentioned

Text: {text}

Rules:
- If "met" → interaction_type = "Meeting"
- If "call" → interaction_type = "Call"
- If "email" → interaction_type = "Email"
- Always extract doctor's name if present
- Keep notes concise

Return ONLY valid JSON:

{{
  "hcp_name": "",
  "interaction_type": "",
  "notes": "",
  "follow_up": ""
}}
"""

        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}],
            temperature=0
        )

        content = response.choices[0].message.content.strip()

        # 🔥 Extract JSON safely
        start = content.find("{")
        end = content.rfind("}") + 1
        json_str = content[start:end]

        data = json.loads(json_str)

        # 🔥 Fallback logic
        hcp_name = data.get("hcp_name") or (
            "Dr Sharma" if "dr sharma" in text.lower() else ""
        )

        interaction_type = data.get("interaction_type") or (
            "Meeting" if "met" in text.lower()
            else "Call" if "call" in text.lower()
            else "Email" if "email" in text.lower()
            else ""
        )

        return {
            "output": "Interaction processed successfully",
            "hcp_name": hcp_name,
            "interaction_type": interaction_type,
            "notes": data.get("notes", text),
            "follow_up": data.get("follow_up", "")
        }

    except Exception as e:
        return {
            "output": "Error processing input",
            "hcp_name": "",
            "interaction_type": "",
            "notes": text,
            "follow_up": "",
            "error": str(e)
        }