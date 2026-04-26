from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from database import engine, Base, SessionLocal
from models import Interaction
from schemas import InteractionCreate
from schemas import InteractionCreate, InteractionUpdate
from ai import extract_interaction
from agent.graph import graph
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow all (for development)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

# DB Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/test")
def test():
    return {"status": "working"}


# 🔥 LOG INTERACTION API
@app.post("/log-interaction")
def log_interaction(data: InteractionCreate, db: Session = Depends(get_db)):
    
    new_interaction = Interaction(
        hcp_name=data.hcp_name,
        interaction_type=data.interaction_type,
        notes=data.notes,
        follow_up=data.follow_up,
        summary="",
        sentiment=""
    )

    db.add(new_interaction)
    db.commit()
    db.refresh(new_interaction)

    return {
        "message": "Interaction logged successfully",
        "id": new_interaction.id
    }

@app.put("/edit-interaction")
def edit_interaction(data: InteractionUpdate, db: Session = Depends(get_db)):
    
    interaction = db.query(Interaction).filter(Interaction.id == data.id).first()

    if not interaction:
        return {"error": "Interaction not found"}

    if data.hcp_name:
        interaction.hcp_name = data.hcp_name
    if data.interaction_type:
        interaction.interaction_type = data.interaction_type
    if data.notes:
        interaction.notes = data.notes
    if data.follow_up:
        interaction.follow_up = data.follow_up

    db.commit()
    db.refresh(interaction)

    return {"message": "Interaction updated successfully"}

@app.post("/ai-chat")
def ai_chat(input_text: str, db: Session = Depends(get_db)):
    
    data = extract_interaction(input_text)

    # If AI fails
    if "error" in data:
        return data

    # Save to DB
    new_interaction = Interaction(
        hcp_name=data.get("hcp_name"),
        interaction_type=data.get("interaction_type"),
        notes=data.get("notes"),
        follow_up=data.get("follow_up"),
        summary="",
        sentiment=""
    )

    db.add(new_interaction)
    db.commit()
    db.refresh(new_interaction)

    return {
        "message": "AI processed & saved",
        "data": data,
        "id": new_interaction.id
    }

@app.get("/interactions")
def get_all_interactions(db: Session = Depends(get_db)):
    interactions = db.query(Interaction).all()
    return interactions

@app.post("/agent")
def run_agent(input_text: str):
    result = graph.invoke({"input": input_text})

    return {
        "output": result.get("output", ""),
        "hcp_name": result.get("hcp_name", ""),
        "notes": result.get("notes", ""),
        "interaction_type": result.get("interaction_type", ""),
        "follow_up": result.get("follow_up", "")
    }

