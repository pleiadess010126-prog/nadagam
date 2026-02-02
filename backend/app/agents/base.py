from pydantic import BaseModel
from typing import Any, Dict, Optional

class AgentConfig(BaseModel):
    name: str
    role: str
    description: str

class AgentResult(BaseModel):
    agent_name: str
    success: bool
    data: Optional[Dict[str, Any]] = None
    message: str

class BaseAgent:
    def __init__(self, config: AgentConfig):
        self.config = config

    async def run_task(self, task_payload: Dict[str, Any]) -> AgentResult:
        """
        Execute the specific task assigned to this agent.
        """
        raise NotImplementedError("Subclasses must implement run_task")
