from langgraph.graph import StateGraph
from agent.tools import *

def agent_node(state):
    user_input = state["input"].lower()

    # 🔥 Keep tool-based routing (required), but FIX priority
    if "edit" in user_input:
        result = edit_interaction_tool.invoke(user_input)

    elif "summary" in user_input:
        result = summarize_tool.invoke(user_input)

    elif "sentiment" in user_input:
        result = sentiment_tool.invoke(user_input)

    # ❗ IMPORTANT: Remove "follow" routing conflict
    # Follow-up is part of extraction, not a separate tool trigger

    else:
        # 🔥 MAIN FLOW → ALWAYS use AI extraction tool
        result = log_interaction_tool.invoke(user_input)

    # 🔥 SAFE RETURN (never crash)
    if isinstance(result, dict):
        return {
            "output": result.get("output", ""),
            "hcp_name": result.get("hcp_name", ""),
            "notes": result.get("notes", ""),
            "interaction_type": result.get("interaction_type", ""),
            "follow_up": result.get("follow_up", "")
        }
    else:
        return {
            "output": str(result),
            "hcp_name": "",
            "notes": "",
            "interaction_type": "",
            "follow_up": ""
        }


builder = StateGraph(dict)

builder.add_node("agent", agent_node)
builder.set_entry_point("agent")

graph = builder.compile()