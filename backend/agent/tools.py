from langchain.tools import tool
from database import SessionLocal
from models import Interaction
from ai import extract_interaction   # 🔥 IMPORTANT

db = SessionLocal()


@tool
def log_interaction_tool(text: str):
    """Logs a new interaction using AI extraction"""

    data = extract_interaction(text)   # 🔥 AI used here

    new_interaction = Interaction(
        hcp_name=data.get("hcp_name", ""),
        interaction_type=data.get("interaction_type", ""),
        notes=data.get("notes", ""),
        follow_up=data.get("follow_up", ""),
        summary="",
        sentiment=""
    )

    db.add(new_interaction)
    db.commit()
    db.refresh(new_interaction)

    # 🔥 RETURN STRUCTURED DATA (VERY IMPORTANT)
    return {
        "output": f"Interaction saved with ID {new_interaction.id}",
        "hcp_name": data.get("hcp_name", ""),
        "interaction_type": data.get("interaction_type", ""),
        "notes": data.get("notes", ""),
        "follow_up": data.get("follow_up", "")
    }


@tool
def edit_interaction_tool(text: str):
    """Edits an existing interaction"""

    interaction = db.query(Interaction).first()

    if interaction:
        interaction.notes = text
        db.commit()

        return {
            "output": "Interaction updated",
            "hcp_name": interaction.hcp_name,
            "interaction_type": interaction.interaction_type,
            "notes": interaction.notes,
            "follow_up": interaction.follow_up
        }

    return {
        "output": "No interaction found",
        "hcp_name": "",
        "interaction_type": "",
        "notes": "",
        "follow_up": ""
    }


@tool
def summarize_tool(text: str):
    """Summarizes the interaction notes"""

    return {
        "output": f"Summary: {text[:50]}",
        "hcp_name": "",
        "interaction_type": "",
        "notes": text,
        "follow_up": ""
    }


@tool
def sentiment_tool(text: str):
    """Analyzes sentiment of the interaction"""

    return {
        "output": "Positive",
        "hcp_name": "",
        "interaction_type": "",
        "notes": text,
        "follow_up": ""
    }


@tool
def followup_tool(text: str):
    """Suggests a follow-up action"""

    return {
        "output": "Follow up next week",
        "hcp_name": "",
        "interaction_type": "",
        "notes": text,
        "follow_up": "Next week"
    }