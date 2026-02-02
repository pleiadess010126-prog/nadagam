from typing import Optional
from sqlmodel import Field, SQLModel
from datetime import datetime

class Project(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    title: str
    genre: str
    target_audience: str
    runtime_minutes: int
    languages: str # Comma-separated or JSON string
    created_at: datetime = Field(default_factory=datetime.utcnow)
    status: str = "concept" # concept, scripting, pre-viz, production, post, completed
    current_mits_cost: float = 0.0
    
class ProjectCreate(SQLModel):
    title: str
    genre: str
    target_audience: str
    runtime_minutes: int
    languages: str = "English"
