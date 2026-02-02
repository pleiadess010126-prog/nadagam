from typing import Optional
from sqlmodel import Field, SQLModel
from datetime import datetime

class Project(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    title: str
    genre: str
    target_audience: str
    runtime_minutes: int
    languages: str # Comma-separated
    pricing_tier: str = "Starter" # Starter, Pro, Enterprise
    created_at: datetime = Field(default_factory=datetime.utcnow)
    status: str = "Development" # Development, Pre-Visualization, Production, Post-Production, Completed
    current_mits_cost: float = 0.0
    temporal_consistency_lock: bool = False
    compliance_certified: bool = False
    metadata_json: Optional[str] = "{}" # Store extra agent-specific data

    
class ProjectCreate(SQLModel):
    title: str
    genre: str
    target_audience: str
    runtime_minutes: int
    languages: str = "English"
    pricing_tier: str = "Starter"

