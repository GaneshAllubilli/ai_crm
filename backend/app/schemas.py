from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List

class InteractionInput(BaseModel):
    hcp_id: int
    type: str
    notes: str
    next_steps: Optional[str] = None

class InteractionOutput(InteractionInput):
    id: int
    date: datetime
    sentiment: Optional[str] = None

    class Config:
        orm_mode = True
