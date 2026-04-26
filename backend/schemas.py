from pydantic import BaseModel

class InteractionCreate(BaseModel):
    hcp_name: str
    interaction_type: str
    notes: str
    follow_up: str

class InteractionUpdate(BaseModel):
    id: int
    hcp_name: str | None = None
    interaction_type: str | None = None
    notes: str | None = None
    follow_up: str | None = None